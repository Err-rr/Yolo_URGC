import { User, LogOut, Bell, Monitor, Shield } from 'lucide-react';

export default function Settings() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-0 h-full w-[40%] bg-[radial-gradient(circle_at_left,rgba(0,180,200,0.12),transparent_60%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 py-12">
        <h1 className="mb-2 text-3xl font-semibold text-white">
          Settings
        </h1>
        <p className="mb-10 text-sm text-white/60">
          Manage your account, preferences, and system configuration.
        </p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="md:col-span-1">
            <div className="rounded-xl border border-white/10 bg-white/5 p-6">
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-teal-400/20 text-teal-300">
                  <User size={36} />
                </div>
                <h2 className="text-sm font-semibold text-white">
                  Shivam Kumar 
                </h2>
                <p className="text-xs text-white/50">
                  Urban Planner · Admin
                </p>
              </div>

              <button
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-400 transition hover:bg-red-500/20"
              >
                <LogOut size={16} />
                Log Out
              </button>
            </div>
          </div>

          <div className="md:col-span-2 space-y-6">
            <div className="rounded-xl border border-white/10 bg-white/5 p-6">
              <div className="mb-3 flex items-center gap-3 text-white">
                <Monitor size={18} className="text-teal-300" />
                <h3 className="text-sm font-semibold">
                  Appearance
                </h3>
              </div>
              <p className="text-xs text-white/60">
                Manage theme, layout density, and visual preferences.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-6">
              <div className="mb-3 flex items-center gap-3 text-white">
                <Bell size={18} className="text-teal-300" />
                <h3 className="text-sm font-semibold">
                  Notifications
                </h3>
              </div>
              <p className="text-xs text-white/60">
                Control alerts for system updates, votes, and reports.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-6">
              <div className="mb-3 flex items-center gap-3 text-white">
                <Shield size={18} className="text-teal-300" />
                <h3 className="text-sm font-semibold">
                  Security & System
                </h3>
              </div>
              <p className="text-xs text-white/60">
                Access control, session security, and advanced system options.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
