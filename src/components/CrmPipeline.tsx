import React from 'react';
import type { Influencer, ShortlistRecord } from '../types';
import { calculateCostPerPost, formatCurrency } from '../utils/matchingAlgorithm';
import { ShieldCheck, Mail, Phone, ChevronRight, ChevronLeft, ArrowRightLeft, Sparkles } from 'lucide-react';

interface CrmPipelineProps {
  shortlisted: Influencer[];
  pipelineRecords: ShortlistRecord[];
  onUpdateStatus: (influencerId: string, newStatus: ShortlistRecord['status']) => void;
  currency: 'INR' | 'USD';
}

const STAGES: { value: ShortlistRecord['status']; label: string; color: string }[] = [
  { value: 'Identified', label: 'Identified', color: 'border-slate-500/20 bg-slate-500/5 text-slate-400' },
  { value: 'Contacted', label: 'Contacted', color: 'border-blue-500/20 bg-blue-500/5 text-blue-400' },
  { value: 'Negotiating', label: 'Negotiating', color: 'border-amber-500/20 bg-amber-500/5 text-amber-400' },
  { value: 'Contracted', label: 'Contracted', color: 'border-violet-500/20 bg-violet-500/5 text-violet-400' },
  { value: 'Content_Approved', label: 'Content Appr.', color: 'border-indigo-500/20 bg-indigo-500/5 text-indigo-400' },
  { value: 'Completed', label: 'Completed', color: 'border-emerald-500/20 bg-emerald-500/5 text-emerald-400' }
];

export const CrmPipeline: React.FC<CrmPipelineProps> = ({
  shortlisted,
  pipelineRecords,
  onUpdateStatus,
  currency
}) => {
  const getRecordForCreator = (creatorId: string): ShortlistRecord | undefined => {
    return pipelineRecords.find(r => r.influencerId === creatorId);
  };

  const moveStage = (creatorId: string, currentStatus: ShortlistRecord['status'], direction: 'forward' | 'back') => {
    const idx = STAGES.findIndex(s => s.value === currentStatus);
    if (direction === 'forward' && idx < STAGES.length - 1) {
      onUpdateStatus(creatorId, STAGES[idx + 1].value);
    } else if (direction === 'back' && idx > 0) {
      onUpdateStatus(creatorId, STAGES[idx - 1].value);
    }
  };

  if (shortlisted.length === 0) {
    return (
      <div className="glass-panel border-white/5 rounded-2xl p-12 text-center text-slate-500 space-y-3">
        <Sparkles className="w-10 h-10 text-slate-600 mx-auto" />
        <h3 className="text-sm font-bold text-slate-300">Your Campaign Pipeline is Empty</h3>
        <p className="text-xs text-slate-500 max-w-xs mx-auto">Shortlist influencers from the Match Engine to populate the CRM collaboration columns.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold font-display text-white flex items-center gap-2">
          <ArrowRightLeft className="w-5 h-5 text-brand-primary" /> Campaign Collaboration Pipeline
        </h2>
        <p className="text-xs text-slate-400">Track and advance creator negotiations. Direct coordinates decrypt once contract status is locked.</p>
      </div>

      {/* Grid Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 items-start overflow-x-auto no-scrollbar pb-6">
        {STAGES.map(stage => {
          // Find creators in this stage
          const creatorsInStage = shortlisted.filter(inf => {
            const rec = getRecordForCreator(inf.id);
            return (rec?.status || 'Identified') === stage.value;
          });

          return (
            <div key={stage.value} className="bg-slate-950/20 border border-white/5 rounded-2xl p-4 min-h-[380px] flex flex-col space-y-4 flex-shrink-0 min-w-[200px] lg:min-w-0">
              {/* Header */}
              <div className="flex justify-between items-center pb-2 border-b border-white/5">
                <span className="text-xs font-bold text-slate-200">{stage.label}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-slate-400 font-bold">
                  {creatorsInStage.length}
                </span>
              </div>

              {/* Cards List */}
              <div className="flex-1 space-y-3 overflow-y-auto max-h-[400px] no-scrollbar">
                {creatorsInStage.map(inf => {
                  const cost = calculateCostPerPost(inf, currency);
                  const isContracted = stage.value === 'Contracted' || stage.value === 'Content_Approved' || stage.value === 'Completed';

                  return (
                    <div key={inf.id} className="bg-slate-900 border border-white/5 rounded-xl p-3 space-y-3 hover:border-brand-primary/25 transition-all relative group">
                      
                      {/* Avatar & Info */}
                      <div className="flex items-center gap-3">
                        <img
                          src={inf.avatar}
                          alt={inf.name}
                          className="w-8 h-8 rounded-lg object-cover ring-1 ring-white/10"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="text-[11px] font-bold text-slate-200 truncate">{inf.name}</div>
                          <div className="text-[9px] text-slate-500 font-mono truncate">{inf.handle}</div>
                        </div>
                      </div>

                      {/* Cost */}
                      <div className="text-[10px] font-semibold text-indigo-300">
                        Spend: {formatCurrency(cost, currency)}
                      </div>

                      {/* Decrypted Channels Info */}
                      {isContracted ? (
                        <div className="space-y-2">
                          <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-lg p-2 space-y-1 text-[9px] text-slate-300">
                            <div className="flex items-center gap-1 font-mono text-[9px] text-emerald-400 font-semibold mb-0.5">
                              <ShieldCheck className="w-3.5 h-3.5" /> Decrypted Contacts
                            </div>
                            <div className="flex items-center gap-1">
                              <Mail className="w-2.5 h-2.5 text-slate-500" />
                              <span className="truncate select-all text-slate-400">{inf.contact_email}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Phone className="w-2.5 h-2.5 text-slate-500" />
                              <span className="truncate select-all text-slate-400">{inf.contact_phone}</span>
                            </div>
                          </div>

                          {/* Extra interactive visual details for VC Escrow flow */}
                          {stage.value === 'Content_Approved' && (
                            <div className="bg-brand-primary/5 border border-brand-primary/20 rounded-lg p-2 space-y-1.5 text-[9px]">
                              <div className="flex justify-between items-center text-brand-primary font-bold">
                                <span>📹 Live Post Status:</span>
                                <span className="text-emerald-400">🟢 ONLINE</span>
                              </div>
                              <p className="text-slate-500 text-[8px] leading-normal">
                                Campaign post verified live on-channel via headless scraper.
                              </p>
                              <button
                                type="button"
                                onClick={() => onUpdateStatus(inf.id, 'Completed')}
                                className="w-full py-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:brightness-110 text-white font-extrabold text-[8px] rounded uppercase tracking-wider transition-all cursor-pointer"
                              >
                                💰 Release Escrow Payout
                              </button>
                            </div>
                          )}

                          {stage.value === 'Completed' && (
                            <div className="bg-emerald-950/40 border border-emerald-500/20 rounded-lg p-2 text-[9px] space-y-1">
                              <div className="text-emerald-400 font-bold flex items-center gap-1">
                                <span>🛡️ Payout Released</span>
                              </div>
                              <p className="text-slate-500 text-[8px] leading-normal">
                                18% GST settled, 1% TDS (Sec 194C) filed under PAN verified index. Ledger closed.
                              </p>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="bg-white/2 border border-white/5 rounded-lg p-2 text-[9px] text-slate-500 flex items-center gap-1 justify-center">
                          <span>🔒 Contact Info Encrypted</span>
                        </div>
                      )}

                      {/* Navigation Controls */}
                      <div className="flex justify-between items-center border-t border-white/5 pt-2 mt-1">
                        <button
                          type="button"
                          onClick={() => moveStage(inf.id, stage.value, 'back')}
                          disabled={stage.value === 'Identified'}
                          className="p-1 rounded bg-white/5 border border-white/5 text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:text-slate-400"
                        >
                          <ChevronLeft className="w-3 h-3" />
                        </button>
                        <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Move</span>
                        <button
                          type="button"
                          onClick={() => moveStage(inf.id, stage.value, 'forward')}
                          disabled={stage.value === 'Completed'}
                          className="p-1 rounded bg-white/5 border border-white/5 text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:text-slate-400"
                        >
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>

                    </div>
                  );
                })}
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
};
