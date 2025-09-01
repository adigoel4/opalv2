export default function Home() {
  return (
    <div className="flex h-full items-center justify-center p-8">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-semibold text-foreground/80">
          Welcome to Opal
        </h2>
        <p className="text-muted-foreground max-w-md">
          Select a visit from the sidebar to view details, or click "Start Visit" to begin a new session.
        </p>
      </div>
    </div>
  );
}