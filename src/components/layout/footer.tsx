export function Footer() {
  return (
    <footer className="border-t py-12 md:py-16 glass mt-auto">
      <div className="container flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex flex-col items-center gap-2 md:items-start text-center md:text-left">
          <span className="font-bold text-xl text-brand">Fairway<span className="text-foreground">Charity</span></span>
          <p className="text-sm text-muted-foreground max-w-[300px]">
            Empowering golfers to make a real-world impact with every swing.
          </p>
        </div>
        <div className="flex gap-4 text-sm text-muted-foreground">
          <a href="#" className="hover:text-foreground">Terms</a>
          <a href="#" className="hover:text-foreground">Privacy</a>
          <a href="#" className="hover:text-foreground">Contact</a>
        </div>
      </div>
    </footer>
  )
}
