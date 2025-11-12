export default function Footer() {
  return (
    <footer className="border-t shrink-0">
      <div className="container mx-auto py-6">
        <p className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} ModVision. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
