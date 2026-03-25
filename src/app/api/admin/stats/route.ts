export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongoose";
import { User } from "@/models/User";
import { Score } from "@/models/Score";
import "@/models/Charity";

export async function GET() {
  await connectToDatabase();
  try {
    const totalSubscribers = await User.countDocuments({ isSubscribed: true });
    
    // Simulate total impact as $12.50 per subscriber per month (simplified for now)
    const impactVal = totalSubscribers * 12.5;

    const totalScores = await Score.countDocuments();
    
    const recentSubscribers = await User.find({ isSubscribed: true })
      .sort({ updatedAt: -1 })
      .limit(5)
      .select('name createdAt');

    // Aggregate charities to get percentages
    const charsAggregation = await User.aggregate([
      { $match: { selectedCharityId: { $ne: null } } },
      { $group: { _id: "$selectedCharityId", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 4 },
      { $lookup: { from: 'charities', localField: '_id', foreignField: '_id', as: 'charityInfo' } }
    ]);

    const totalUsersWithCharity = await User.countDocuments({ selectedCharityId: { $ne: null } });

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const topCharities = charsAggregation.map((c: any) => ({
      name: c.charityInfo[0]?.name || "Unknown",
      percentage: totalUsersWithCharity > 0 ? Math.round((c.count / totalUsersWithCharity) * 100) : 0
    }));

    return NextResponse.json({
      activeSubscribers: totalSubscribers,
      totalImpact: impactVal,
      scoresSubmitted: totalScores,
      recentSubscribers,
      topCharities
    });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : String(err) }, { status: 500 });
  }
}
