import { useAuth } from '../contexts/AuthContext';
import { LogOut, Shield, User } from 'lucide-react';
import { TaskManager } from './TaskManager';

export function Dashboard() {
  const { profile, signOut, isAdmin } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="flex items-center justify-center w-12 h-12 bg-slate-900 rounded-xl">
                {isAdmin ? (
                  <Shield className="w-6 h-6 text-white" />
                ) : (
                  <User className="w-6 h-6 text-white" />
                )}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  Task Manager
                </h1>
                <p className="text-sm text-slate-600">
                  Welcome back, {profile?.full_name}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {isAdmin && (
                <span className="px-3 py-1.5 bg-slate-900 text-white text-sm font-medium rounded-lg">
                  Admin
                </span>
              )}
              <button
                onClick={signOut}
                className="flex items-center space-x-2 px-4 py-2 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all"
              >
                <LogOut className="w-4 h-4" />
                <span className="font-medium">Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <TaskManager />
      </main>
    </div>
  );
}
