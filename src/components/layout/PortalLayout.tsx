import React, { useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeftRight,
  Bell,
  ChevronDown,
  Home,
  LogOut,
  LucideIcon,
  Menu,
  Settings,
  Store,
  Truck,
  X,
} from 'lucide-react';
import { Logo } from '../common/Logo';
import { useShongjog } from '../../context/ShongjogContext';
import { UserRole } from '../../types';

export interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
  badge?: string | number;
  end?: boolean;
}

interface PortalLayoutProps {
  role: UserRole;
  navItems: NavItem[];
}

export const PortalLayout: React.FC<PortalLayoutProps> = ({ role, navItems }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    setActiveRole,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    shopSettings,
    distributorSettings,
  } = useShongjog();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveRole(role);
  }, [role, setActiveRole]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const roleNotifications = notifications.filter((n) => n.role === role);
  const unreadCount = roleNotifications.filter((n) => !n.read).length;

  const isRetailer = role === 'retailer';
  const accountName = isRetailer ? shopSettings.ownerName : distributorSettings.managerName;
  const orgName = isRetailer ? shopSettings.shopName : distributorSettings.companyName;

  const switchPortal = () => {
    const targetRole: UserRole = isRetailer ? 'distributor' : 'retailer';
    setActiveRole(targetRole);
    navigate(targetRole === 'retailer' ? '/retailer' : '/distributor');
  };

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full bg-white border-r border-slate-200/80">
      <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="text-left focus:outline-none"
        >
          <Logo />
        </button>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-[#738078] hover:bg-slate-100"
          aria-label="Close navigation"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="px-4 py-3 border-b border-slate-100">
        <div
          className={`rounded-xl p-3 flex items-center gap-3 ${
            isRetailer ? 'bg-[#EBF8F2]' : 'bg-[#104B36] text-white'
          }`}
        >
          <div
            className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
              isRetailer ? 'bg-[#16A36A] text-white' : 'bg-white/15 text-white'
            }`}
          >
            {isRetailer ? <Store className="w-4 h-4" /> : <Truck className="w-4 h-4" />}
          </div>
          <div className="min-w-0 flex-1">
            <p
              className={`text-[10px] font-semibold uppercase tracking-wider ${
                isRetailer ? 'text-[#104B36]/80' : 'text-emerald-200'
              }`}
            >
              {isRetailer ? 'Retailer Portal' : 'Distributor Portal'}
            </p>
            <p
              className={`text-xs font-bold truncate ${
                isRetailer ? 'text-[#17231D]' : 'text-white'
              }`}
            >
              {orgName}
            </p>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto scrollbar-thin px-3 py-3 space-y-0.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#EBF8F2] text-[#104B36] font-semibold'
                    : 'text-[#738078] hover:text-[#17231D] hover:bg-slate-50'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-[#16A36A]' : 'text-[#738078]'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </div>
                  {item.badge !== undefined && Number(item.badge) > 0 && (
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-800">
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="p-3 border-t border-slate-100 space-y-2">
        <button
          type="button"
          onClick={switchPortal}
          className="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold text-[#104B36] bg-[#F7F9F7] hover:bg-[#EBF8F2] border border-slate-200/80 transition-colors"
        >
          <span className="flex items-center gap-2">
            <ArrowLeftRight className="w-3.5 h-3.5 text-[#16A36A]" />
            Switch to {isRetailer ? 'Distributor' : 'Retailer'}
          </span>
          <span className="text-[10px] text-[#738078]">Demo</span>
        </button>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-[#738078] hover:text-[#17231D] hover:bg-slate-50 transition-colors"
        >
          <Home className="w-3.5 h-3.5" />
          Back to Public Website
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F9F7] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#17231D]/40"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] h-full z-10">{renderSidebarContent()}</div>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200/80 px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg text-[#17231D] hover:bg-slate-100"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-[#17231D] truncate">{orgName}</span>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#EBF8F2] text-[#104B36]">
                  SDG 12.3 Connected Demo
                </span>
              </div>
              <p className="text-[11px] text-[#738078] hidden sm:block">
                {isRetailer
                  ? 'Mirpur-10, Dhaka · Retail Shop Management'
                  : 'Tejgaon I/A, Dhaka · Wholesale Supply Hub'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={switchPortal}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 bg-[#F7F9F7] hover:bg-[#EBF8F2] text-[#104B36] transition-colors"
            >
              <ArrowLeftRight className="w-3.5 h-3.5 text-[#16A36A]" />
              <span>{isRetailer ? 'Distributor View' : 'Retailer View'}</span>
            </button>

            {/* Notifications Dropdown */}
            <div className="relative" ref={notifRef}>
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((prev) => !prev);
                  setProfileOpen(false);
                }}
                className="relative p-2 rounded-xl border border-slate-200/80 bg-white hover:bg-slate-50 text-[#17231D] transition-colors"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl border border-slate-200 shadow-elevated overflow-hidden z-40 animate-fade-in">
                  <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-[#17231D]">Notifications</p>
                      <p className="text-[11px] text-[#738078]">{unreadCount} unread alerts</p>
                    </div>
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={() => markAllNotificationsRead(role)}
                        className="text-xs font-medium text-[#16A36A] hover:underline"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                    {roleNotifications.map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => markNotificationRead(n.id)}
                        className={`w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors flex items-start gap-3 ${
                          !n.read ? 'bg-[#EBF8F2]/40' : ''
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                            n.severity === 'danger'
                              ? 'bg-red-500'
                              : n.severity === 'warning'
                              ? 'bg-amber-500'
                              : n.severity === 'success'
                              ? 'bg-[#16A36A]'
                              : 'bg-sky-500'
                          }`}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-[#17231D]">{n.title}</p>
                          <p className="text-xs text-[#738078] mt-0.5 leading-snug">{n.message}</p>
                          <p className="text-[10px] text-[#94A199] mt-1">{n.time}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((prev) => !prev);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2 pl-2 pr-2.5 py-1.5 rounded-xl border border-slate-200/80 bg-white hover:bg-slate-50 transition-colors"
              >
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white ${
                    isRetailer ? 'bg-[#16A36A]' : 'bg-[#104B36]'
                  }`}
                >
                  {accountName.charAt(0)}
                </div>
                <div className="hidden sm:block text-left leading-tight">
                  <p className="text-xs font-semibold text-[#17231D]">{accountName}</p>
                  <p className="text-[10px] text-[#738078]">
                    {isRetailer ? 'Shop Owner' : 'Supply Manager'}
                  </p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-[#738078]" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl border border-slate-200 shadow-elevated py-1.5 z-40 animate-fade-in">
                  <div className="px-3.5 py-2 border-b border-slate-100">
                    <p className="text-xs font-semibold text-[#17231D]">{accountName}</p>
                    <p className="text-[11px] text-[#738078] truncate">{orgName}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      navigate(isRetailer ? '/retailer/settings' : '/distributor/settings');
                    }}
                    className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-[#17231D] hover:bg-slate-50"
                  >
                    <Settings className="w-3.5 h-3.5 text-[#738078]" />
                    Account & Portal Settings
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      switchPortal();
                    }}
                    className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-[#17231D] hover:bg-slate-50"
                  >
                    <ArrowLeftRight className="w-3.5 h-3.5 text-[#16A36A]" />
                    Switch to {isRetailer ? 'Distributor' : 'Retailer'} Portal
                  </button>
                  <div className="border-t border-slate-100 mt-1 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate('/');
                      }}
                      className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-red-600 hover:bg-red-50"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      Exit to Landing Page
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
