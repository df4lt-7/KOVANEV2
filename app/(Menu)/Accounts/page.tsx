"use client";

import React, { useState } from "react";
import { GlassPanel } from "@/components/usages/GlassPanel";
import { Plus, Settings, Eye, EyeOff, X, Server, Key, UserCircle, RefreshCcw } from "lucide-react";

const ACCOUNTS = [
    { id: 1, broker: "FTMO", name: "FTMO — Phase 2", balance: "$100,000", status: "Connected", lastSync: "2 mins ago", server: "FTMO-Server2", login: "1042857" },
    { id: 2, broker: "MyFundedFX", name: "MFFX Main", balance: "$50,000", status: "Connected", lastSync: "5 mins ago", server: "MFFX-Live", login: "2093714" },
    { id: 3, broker: "Apex", name: "Apex — Phase 1", balance: "$150,000", status: "Error", lastSync: "2 hours ago", server: "Apex-Rithmic", login: "3157629" },
];

export default function AccountsPage() {
    const [selectedAccount, setSelectedAccount] = useState<typeof ACCOUNTS[0] | null>(null);
    const [showPassword, setShowPassword] = useState(false);
    const [kovanePassword, setKovanePassword] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const [isAddingAccount, setIsAddingAccount] = useState(false);

    const handleRevealPassword = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock authentication check
        if (kovanePassword === "kovane") {
            setShowPassword(true);
            setPasswordError("");
        } else {
            setPasswordError("Incorrect Kovane password");
        }
    };

    const handleCloseModal = () => {
        setSelectedAccount(null);
        setShowPassword(false);
        setKovanePassword("");
        setPasswordError("");
        setIsAddingAccount(false);
    };

    return (
        <div className="space-y-6 pb-12 w-full pt-4 max-w-7xl mx-auto">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-display text-white">Accounts</h1>
                    <p className="text-text-muted mt-1">Manage your connected brokerage and prop firm accounts.</p>
                </div>
                <button 
                    onClick={() => setIsAddingAccount(true)}
                    className="flex items-center gap-2 bg-[#35D0BA] text-[#0A0B0D] px-5 py-2.5 rounded-lg font-medium hover:bg-[#1D7A8C] hover:text-white transition-colors"
                >
                    <Plus className="w-5 h-5" />
                    Add Account
                </button>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {ACCOUNTS.map((account) => (
                    <GlassPanel 
                        key={account.id} 
                        className="p-6 flex items-center justify-between group cursor-pointer hover:border-[#35D0BA]/30 transition-all transform hover:-translate-y-1"
                        onClick={() => setSelectedAccount(account)}
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-white/5 border border-glass-border flex items-center justify-center shrink-0 group-hover:bg-[#35D0BA]/10 transition-colors">
                                <span className="font-display text-lg text-white font-bold group-hover:text-[#35D0BA]">{account.broker[0]}</span>
                            </div>
                            <div>
                                <h3 className="text-lg font-medium text-white">{account.name}</h3>
                                <div className="flex items-center gap-2 text-sm mt-1">
                                    <span className="text-white font-mono">{account.balance}</span>
                                    <span className="text-text-dim">•</span>
                                    <span className="text-text-muted">{account.broker}</span>
                                </div>
                            </div>
                        </div>
                        
                        <div className="flex flex-col items-end">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-sm text-text-muted">{account.status}</span>
                                <div className={`w-2 h-2 rounded-full ${account.status === 'Connected' ? 'bg-[#4FB77D] shadow-[0_0_8px_#4FB77D]' : 'bg-[#E8A33D] shadow-[0_0_8px_#E8A33D]'}`} />
                            </div>
                            <span className="text-xs text-text-dim">Sync: {account.lastSync}</span>
                        </div>
                    </GlassPanel>
                ))}
            </div>

            {/* Account Details Modal */}
            {selectedAccount && !isAddingAccount && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div 
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
                        onClick={handleCloseModal} 
                    />
                    
                    <GlassPanel className="relative z-10 w-full max-w-md p-6 bg-[#0A0B0D]/95 border-white/20 shadow-2xl">
                        <button 
                            className="absolute top-4 right-4 z-20 text-text-muted hover:text-white transition-colors p-1 bg-white/5 rounded-full hover:bg-white/10"
                            onClick={handleCloseModal}
                        >
                            <X className="w-5 h-5" />
                        </button>
                        
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-14 h-14 rounded-full bg-[#35D0BA]/10 border border-[#35D0BA]/30 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(53,208,186,0.15)]">
                                <span className="font-display text-2xl text-[#35D0BA] font-bold">{selectedAccount.broker[0]}</span>
                            </div>
                            <div>
                                <h2 className="text-2xl font-display text-white">{selectedAccount.name}</h2>
                                <p className="text-sm text-text-muted">{selectedAccount.broker} • {selectedAccount.balance}</p>
                            </div>
                        </div>

                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between items-center p-4 rounded-lg bg-white/5 border border-glass-border">
                                <div className="flex items-center gap-3">
                                    <Server className="w-5 h-5 text-[#35D0BA]" />
                                    <div>
                                        <div className="text-xs text-text-dim">Server</div>
                                        <div className="text-sm text-white font-mono">{selectedAccount.server}</div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-between items-center p-4 rounded-lg bg-white/5 border border-glass-border">
                                <div className="flex items-center gap-3">
                                    <UserCircle className="w-5 h-5 text-[#35D0BA]" />
                                    <div>
                                        <div className="text-xs text-text-dim">Login ID</div>
                                        <div className="text-sm text-white font-mono">{selectedAccount.login}</div>
                                    </div>
                                </div>
                            </div>

                            <div className="p-4 rounded-lg bg-white/5 border border-glass-border space-y-3">
                                <div className="flex items-center gap-3">
                                    <Key className="w-5 h-5 text-[#35D0BA]" />
                                    <div className="flex-1">
                                        <div className="text-xs text-text-dim">Password</div>
                                        {showPassword ? (
                                            <div className="text-sm text-white font-mono mt-1 tracking-wider">
                                                trader_pass_123!
                                            </div>
                                        ) : (
                                            <div className="text-sm text-white font-mono mt-1 tracking-widest text-xl">
                                                ••••••••••••
                                            </div>
                                        )}
                                    </div>
                                    <button 
                                        className="text-text-muted hover:text-white"
                                        onClick={() => setShowPassword(!showPassword)}
                                        title={showPassword ? "Hide password" : "Show password"}
                                    >
                                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                    </button>
                                </div>

                                {!showPassword && (
                                    <form onSubmit={handleRevealPassword} className="mt-3 pt-3 border-t border-glass-border">
                                        <p className="text-xs text-text-muted mb-2">Enter your Kovane login password to reveal:</p>
                                        <div className="flex gap-2">
                                            <input 
                                                type="password" 
                                                placeholder="Password (type 'kovane')" 
                                                value={kovanePassword}
                                                onChange={(e) => setKovanePassword(e.target.value)}
                                                className="flex-1 bg-[#12151A] border border-[#35D0BA]/30 text-sm rounded-md px-3 py-1.5 text-white focus:outline-none focus:border-[#35D0BA] transition-colors"
                                            />
                                            <button 
                                                type="submit"
                                                className="bg-[#35D0BA] text-[#0A0B0D] font-medium text-sm px-4 py-1.5 rounded-md hover:bg-[#1D7A8C] hover:text-white transition-colors"
                                            >
                                                Reveal
                                            </button>
                                        </div>
                                        {passwordError && (
                                            <p className="text-xs text-[#E8A33D] mt-2">{passwordError}</p>
                                        )}
                                    </form>
                                )}
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button className="flex-1 flex items-center justify-center gap-2 bg-white/5 border border-glass-border hover:bg-white/10 text-white px-4 py-2.5 rounded-lg font-medium transition-colors">
                                <RefreshCcw className="w-4 h-4" />
                                Sync Now
                            </button>
                            <button className="flex-1 flex items-center justify-center gap-2 bg-white/5 border border-glass-border hover:bg-white/10 text-white px-4 py-2.5 rounded-lg font-medium transition-colors">
                                <Settings className="w-4 h-4" />
                                Settings
                            </button>
                        </div>
                    </GlassPanel>
                </div>
            )}

            {/* Add Account Modal */}
            {isAddingAccount && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div 
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
                        onClick={handleCloseModal} 
                    />
                    
                    <GlassPanel className="relative z-10 w-full max-w-lg p-8 bg-[#0A0B0D]/95 border-[#35D0BA]/20 shadow-2xl">
                        <button 
                            className="absolute top-4 right-4 z-20 text-text-muted hover:text-white transition-colors p-1 bg-white/5 rounded-full hover:bg-white/10"
                            onClick={handleCloseModal}
                        >
                            <X className="w-5 h-5" />
                        </button>
                        
                        <h2 className="text-2xl font-display text-white mb-2">Connect New Account</h2>
                        <p className="text-sm text-text-muted mb-8">Add your brokerage or prop firm credentials. Your data is encrypted locally.</p>

                        <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); handleCloseModal(); }}>
                            <div>
                                <label className="block text-xs text-text-muted uppercase tracking-wider mb-2">Select Broker</label>
                                <select className="w-full bg-[#12151A] border border-glass-border text-sm rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#35D0BA] transition-colors">
                                    <option>FTMO</option>
                                    <option>MyFundedFX</option>
                                    <option>Apex Trader Funding</option>
                                    <option>Funding Pips</option>
                                    <option>Other / MetaTrader 4/5</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs text-text-muted uppercase tracking-wider mb-2">Account Name</label>
                                <input 
                                    type="text" 
                                    placeholder="e.g. MyFundedFX Phase 1" 
                                    className="w-full bg-[#12151A] border border-glass-border text-sm rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#35D0BA] transition-colors"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs text-text-muted uppercase tracking-wider mb-2">Server</label>
                                    <input 
                                        type="text" 
                                        placeholder="Broker-Server" 
                                        className="w-full bg-[#12151A] border border-glass-border text-sm rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#35D0BA] transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-text-muted uppercase tracking-wider mb-2">Platform</label>
                                    <select className="w-full bg-[#12151A] border border-glass-border text-sm rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#35D0BA] transition-colors">
                                        <option>MetaTrader 5</option>
                                        <option>MetaTrader 4</option>
                                        <option>cTrader</option>
                                        <option>TradeLocker</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs text-text-muted uppercase tracking-wider mb-2">Login ID</label>
                                    <input 
                                        type="text" 
                                        placeholder="Account Number" 
                                        className="w-full bg-[#12151A] border border-glass-border text-sm rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#35D0BA] transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-text-muted uppercase tracking-wider mb-2">Password</label>
                                    <input 
                                        type="password" 
                                        placeholder="••••••••" 
                                        className="w-full bg-[#12151A] border border-glass-border text-sm rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#35D0BA] transition-colors"
                                    />
                                </div>
                            </div>

                            <button type="submit" className="w-full mt-4 flex items-center justify-center gap-2 bg-[#35D0BA] text-[#0A0B0D] px-5 py-3 rounded-lg font-medium hover:bg-[#1D7A8C] hover:text-white transition-colors">
                                <Plus className="w-5 h-5" />
                                Connect Account
                            </button>
                        </form>
                    </GlassPanel>
                </div>
            )}
        </div>
    );
}
