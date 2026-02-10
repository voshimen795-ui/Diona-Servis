import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft, Lock, Trash2, Mail, MailOpen, Clock, LogOut, Inbox, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface Inquiry {
  id: number;
  name: string;
  email: string;
  message: string;
  image: string | null;
  read: boolean;
  createdAt: string;
}

export default function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);

  useEffect(() => {
    fetch("/api/admin/check")
      .then((res) => res.json())
      .then((data) => {
        if (data.isAdmin) {
          setIsLoggedIn(true);
          fetchInquiries();
        }
      })
      .finally(() => setCheckingSession(false));
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        setIsLoggedIn(true);
        fetchInquiries();
      } else {
        setError("Pogrešna lozinka.");
      }
    } catch {
      setError("Greška pri povezivanju.");
    }
    setLoading(false);
  };

  const fetchInquiries = async () => {
    try {
      const res = await fetch("/api/inquiries");
      const data = await res.json();
      setInquiries(data);
    } catch {
      console.error("Failed to fetch inquiries");
    }
  };

  const toggleRead = async (inquiry: Inquiry) => {
    try {
      const res = await fetch(`/api/inquiries/${inquiry.id}/read`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ read: !inquiry.read }),
      });
      if (res.ok) {
        const updated = await res.json();
        setInquiries((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
        if (selectedInquiry?.id === updated.id) setSelectedInquiry(updated);
      }
    } catch {
      console.error("Failed to toggle read");
    }
  };

  const deleteInquiry = async (id: number) => {
    try {
      const res = await fetch(`/api/inquiries/${id}`, { method: "DELETE" });
      if (res.ok) {
        setInquiries((prev) => prev.filter((i) => i.id !== id));
        if (selectedInquiry?.id === id) setSelectedInquiry(null);
      }
    } catch {
      console.error("Failed to delete inquiry");
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("sr-RS", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const unreadCount = inquiries.filter((i) => !i.read).length;

  if (checkingSession) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="bg-card border border-white/10 rounded-3xl p-10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl -mr-24 -mt-24" />

            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-primary/15 flex items-center justify-center mx-auto mb-6">
                <Lock className="w-8 h-8 text-primary" />
              </div>

              <h1 className="text-3xl font-display font-bold text-white text-center mb-2">
                Admin Panel
              </h1>
              <p className="text-gray-400 text-center mb-8">
                Unesite lozinku za pristup
              </p>

              <form onSubmit={handleLogin} className="space-y-5">
                <Input
                  data-testid="input-admin-password"
                  type="password"
                  placeholder="Lozinka"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-background/50 border-white/10 text-white placeholder:text-gray-600 focus:border-primary/50 h-14 text-lg rounded-xl"
                />

                {error && (
                  <p data-testid="text-login-error" className="text-red-400 text-sm text-center">{error}</p>
                )}

                <Button
                  data-testid="button-admin-login"
                  type="submit"
                  disabled={loading || !password}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-6 rounded-2xl text-lg"
                >
                  {loading ? "Provera..." : "Prijavi se"}
                </Button>
              </form>

              <div className="mt-6 text-center">
                <Link href="/">
                  <a className="text-gray-500 hover:text-gray-300 text-sm transition-colors">
                    ← Nazad na sajt
                  </a>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-background/90 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <a className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors group">
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              </a>
            </Link>
            <h1 className="font-display font-bold text-xl text-white">
              Admin Panel
            </h1>
            {unreadCount > 0 && (
              <span className="bg-primary/20 text-primary text-sm font-bold px-3 py-1 rounded-full border border-primary/30">
                {unreadCount} {unreadCount === 1 ? "novi" : "novih"}
              </span>
            )}
          </div>
          <button
            data-testid="button-admin-logout"
            onClick={async () => {
              await fetch("/api/admin/logout", { method: "POST" });
              setIsLoggedIn(false);
              setPassword("");
              setInquiries([]);
              setSelectedInquiry(null);
            }}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
          >
            <LogOut className="w-4 h-4" />
            Odjavi se
          </button>
        </div>
      </header>

      <main className="pt-24 pb-12">
        <div className="container mx-auto px-6">
          {inquiries.length === 0 ? (
            <div className="text-center py-32">
              <Inbox className="w-16 h-16 text-gray-600 mx-auto mb-6" />
              <h2 className="text-2xl font-display font-bold text-gray-400 mb-2">Nema upita</h2>
              <p className="text-gray-500">Kada neko pošalje upit kroz kontakt formu, pojaviće se ovde.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Inquiry List */}
              <div className="lg:col-span-1 space-y-3">
                <h2 className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-4 px-1">
                  Upiti ({inquiries.length})
                </h2>
                {inquiries.map((inquiry) => (
                  <motion.div
                    key={inquiry.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    onClick={() => {
                      setSelectedInquiry(inquiry);
                      if (!inquiry.read) toggleRead(inquiry);
                    }}
                    data-testid={`card-inquiry-${inquiry.id}`}
                    className={cn(
                      "p-5 rounded-2xl border cursor-pointer transition-all",
                      selectedInquiry?.id === inquiry.id
                        ? "bg-primary/10 border-primary/30"
                        : "bg-card/40 border-white/5 hover:border-white/15",
                      !inquiry.read && "border-l-4 border-l-primary"
                    )}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className={cn(
                        "font-display font-bold text-lg truncate",
                        inquiry.read ? "text-gray-300" : "text-white"
                      )}>
                        {inquiry.name}
                      </h3>
                      {!inquiry.read && (
                        <span className="w-2.5 h-2.5 bg-primary rounded-full shrink-0 mt-2 ml-2" />
                      )}
                    </div>
                    <p className="text-gray-500 text-sm truncate mb-2">{inquiry.email}</p>
                    <p className="text-gray-400 text-sm line-clamp-2">{inquiry.message}</p>
                    <div className="flex items-center gap-1.5 mt-3 text-gray-600 text-xs">
                      <Clock className="w-3 h-3" />
                      {formatDate(inquiry.createdAt)}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Inquiry Detail */}
              <div className="lg:col-span-2">
                <AnimatePresence mode="wait">
                  {selectedInquiry ? (
                    <motion.div
                      key={selectedInquiry.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="bg-card/40 border border-white/10 rounded-3xl p-8 md:p-10 sticky top-24"
                    >
                      <div className="flex items-start justify-between mb-8">
                        <div>
                          <h2 className="text-3xl font-display font-bold text-white mb-2">
                            {selectedInquiry.name}
                          </h2>
                          <a
                            href={`mailto:${selectedInquiry.email}`}
                            className="text-primary hover:underline text-lg"
                          >
                            {selectedInquiry.email}
                          </a>
                          <div className="flex items-center gap-1.5 mt-2 text-gray-500 text-sm">
                            <Clock className="w-3.5 h-3.5" />
                            {formatDate(selectedInquiry.createdAt)}
                          </div>
                        </div>
                      </div>

                      <div className="bg-background/50 border border-white/5 rounded-2xl p-6 mb-8">
                        <p className="text-gray-200 text-lg leading-relaxed whitespace-pre-wrap">
                          {selectedInquiry.message}
                        </p>
                      </div>

                      {selectedInquiry.image && (
                        <div className="mb-8">
                          <div className="flex items-center gap-2 mb-3 text-gray-400 text-sm">
                            <ImageIcon className="w-4 h-4" />
                            <span>Slika saobraćajne</span>
                          </div>
                          <a href={selectedInquiry.image} target="_blank" rel="noopener noreferrer">
                            <img
                              src={selectedInquiry.image}
                              alt="Slika saobraćajne dozvole"
                              className="max-h-80 rounded-2xl border border-white/10 object-contain hover:opacity-90 transition-opacity cursor-pointer"
                            />
                          </a>
                        </div>
                      )}

                      <div className="flex items-center gap-3">
                        <Button
                          data-testid="button-toggle-read"
                          onClick={() => toggleRead(selectedInquiry)}
                          variant="outline"
                          className="border-white/10 text-gray-300 hover:bg-white/10 rounded-xl gap-2"
                        >
                          {selectedInquiry.read ? (
                            <>
                              <Mail className="w-4 h-4" />
                              Označi kao nepročitano
                            </>
                          ) : (
                            <>
                              <MailOpen className="w-4 h-4" />
                              Označi kao pročitano
                            </>
                          )}
                        </Button>

                        <a href={`mailto:${selectedInquiry.email}`}>
                          <Button className="bg-primary hover:bg-primary/90 text-white rounded-xl gap-2">
                            <Mail className="w-4 h-4" />
                            Odgovori
                          </Button>
                        </a>

                        <Button
                          data-testid="button-delete-inquiry"
                          onClick={() => deleteInquiry(selectedInquiry.id)}
                          variant="outline"
                          className="border-red-500/20 text-red-400 hover:bg-red-500/10 rounded-xl gap-2 ml-auto"
                        >
                          <Trash2 className="w-4 h-4" />
                          Obriši
                        </Button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex flex-col items-center justify-center py-32 text-center"
                    >
                      <Mail className="w-12 h-12 text-gray-600 mb-4" />
                      <p className="text-gray-500 text-lg">Izaberite upit sa leve strane</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}