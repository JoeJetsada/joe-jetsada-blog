import { useState } from "react";
import { Link } from "react-router-dom";
import { Bell, ExternalLink, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const MOCK_NOTIFICATIONS = [
  { id: 1, type: "comment", title: "New Comment", message: "Someone commented on 'Monstera Albo Care Guide'", time: "2 minutes ago", read: false, link: "/post/1" },
  { id: 2, type: "like", title: "Post Liked", message: "Your article 'Philodendron Pink Princess' received 50 likes", time: "1 hour ago", read: false, link: "/post/2" },
  { id: 3, type: "system", title: "Article Featured", message: "Your article was featured on the homepage this week", time: "Yesterday", read: false, link: "/" },
  { id: 4, type: "comment", title: "New Comment", message: "New reply on 'Hoya Kerrii: Heart-Shaped Succulent'", time: "2 days ago", read: true, link: "/post/4" },
  { id: 5, type: "system", title: "Welcome", message: "Welcome to the Jn. Admin Panel! Start by creating your first article.", time: "15 Jan 2024", read: true, link: "/admin/articles/create" },
];

const TYPE_COLORS = {
  comment: "bg-green-100 text-green-700",
  like: "bg-amber-100 text-amber-700",
  system: "bg-blue-100 text-blue-700",
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const unreadCount = notifications.filter((n) => !n.read).length;

  function markRead(id) {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }

  function markAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  return (
    <div className="rounded-2xl bg-white/80 backdrop-blur-md p-6 shadow-sm">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-accent-100">Notifications</h1>
          <p className="mt-0.5 text-sm text-red-300">
            {unreadCount > 0 ? `${unreadCount} unread` : "All caught up!"}
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            type="button"
            onClick={markAllRead}
            className="flex items-center gap-1.5 text-sm font-medium text-accent-100 hover:underline"
          >
            <Check className="size-4" /> Mark all as read
          </button>
        )}
      </div>

      {/* List */}
      <div className="mt-5 flex flex-col divide-y divide-green-50">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`flex items-start gap-4 py-4 transition-colors ${!n.read ? "bg-green-50/40" : ""}`}
          >
            {/* Dot */}
            <div className="mt-1 flex shrink-0 flex-col items-center pt-0.5">
              <span className={`size-2 rounded-full ${!n.read ? "bg-accent-100" : "bg-transparent"}`} />
            </div>

            {/* Icon + Content */}
            <div className="flex flex-1 items-start gap-3">
              <div className={`flex size-9 shrink-0 items-center justify-center rounded-full ${TYPE_COLORS[n.type]}`}>
                <Bell className="size-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className={`text-sm font-medium ${n.read ? "text-red-300" : "text-red-400"}`}>{n.title}</p>
                  <span className="shrink-0 text-xs text-red-300">{n.time}</span>
                </div>
                <p className="mt-0.5 text-sm text-red-300">{n.message}</p>
              </div>
            </div>

            {/* View button */}
            <Button
              variant="accent-outline"
              className="shrink-0 h-8 gap-1.5 rounded-lg px-3 text-xs"
              render={<Link to={n.link} onClick={() => markRead(n.id)} />}
            >
              <ExternalLink className="size-3" /> View
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
