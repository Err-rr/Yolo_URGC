export default function Analysis() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-0 h-full w-[40%] bg-[radial-gradient(circle_at_left,rgba(0,180,200,0.12),transparent_60%)]" />
      </div>

      <div className="relative z-10 flex min-h-screen items-center justify-center">
        <h1 className="text-4xl font-semibold text-white">
          Hello Team Yolo
        </h1>
      </div>
    </div>
  );
}
