import React, { useState } from 'react';
import { Play, Trophy, Users, RefreshCw, Sparkles, CheckCircle2, ChevronRight, Award, Flame } from 'lucide-react';
import { Language } from '../types';

interface InteractiveBracketDemoProps {
  language: Language;
  onOpenContact: (source?: string) => void;
}

interface SimulatedMatch {
  id: string;
  round: string;
  court: string;
  player1: string;
  player2: string;
  score1: number;
  score2: number;
  status: 'live' | 'completed' | 'upcoming';
  winner?: 1 | 2;
}

export const InteractiveBracketDemo: React.FC<InteractiveBracketDemoProps> = ({
  language,
  onOpenContact,
}) => {
  const [activeTab, setActiveTab] = useState<'mixer' | 'knockout' | 'roundrobin'>('mixer');

  // Simulated live match data for the Interactive Demo
  const [matches, setMatches] = useState<SimulatedMatch[]>([
    {
      id: 'm1',
      round: 'Round 1 · Court 1',
      court: 'Court 1',
      player1: 'Minh Anh & Tuan Kiet',
      player2: 'Hoang Nam & Bao Chau',
      score1: 11,
      score2: 8,
      status: 'completed',
      winner: 1,
    },
    {
      id: 'm2',
      round: 'Round 1 · Court 2',
      court: 'Court 2',
      player1: 'Thu Ha & Duc Long',
      player2: 'Khanh Linh & Quang Huy',
      score1: 9,
      score2: 11,
      status: 'completed',
      winner: 2,
    },
    {
      id: 'm3',
      round: 'Round 2 · Court 1',
      court: 'Court 1',
      player1: 'Minh Anh & Khanh Linh',
      player2: 'Tuan Kiet & Quang Huy',
      score1: 10,
      score2: 9,
      status: 'live',
    },
    {
      id: 'm4',
      round: 'Round 2 · Court 2',
      court: 'Court 2',
      player1: 'Hoang Nam & Thu Ha',
      player2: 'Bao Chau & Duc Long',
      score1: 0,
      score2: 0,
      status: 'upcoming',
    },
  ]);

  const [leaderboard, setLeaderboard] = useState([
    { rank: 1, name: 'Minh Anh', pts: 21, win: 2, diff: '+4', status: 'In Final' },
    { rank: 2, name: 'Khanh Linh', pts: 21, win: 2, diff: '+3', status: 'In Final' },
    { rank: 3, name: 'Quang Huy', pts: 20, win: 1, diff: '+1', status: 'Semis' },
    { rank: 4, name: 'Tuan Kiet', pts: 20, win: 1, diff: '0', status: 'Semis' },
    { rank: 5, name: 'Thu Ha', pts: 17, win: 0, diff: '-4', status: 'Consolation' },
  ]);

  const [hasSimulated, setHasSimulated] = useState(false);

  // Quick point simulation trigger
  const handleScoreUpdate = () => {
    setMatches((prev) =>
      prev.map((m) => {
        if (m.id === 'm3') {
          return {
            ...m,
            score1: 11,
            score2: 9,
            status: 'completed',
            winner: 1,
          };
        }
        if (m.id === 'm4') {
          return {
            ...m,
            score1: 4,
            score2: 3,
            status: 'live',
          };
        }
        return m;
      })
    );

    setLeaderboard((prev) => [
      { rank: 1, name: 'Minh Anh', pts: 22, win: 2, diff: '+5', status: 'Gold Medal' },
      { rank: 2, name: 'Khanh Linh', pts: 22, win: 2, diff: '+4', status: 'Silver Medal' },
      { rank: 3, name: 'Tuan Kiet', pts: 20, win: 1, diff: '-1', status: 'Bronze' },
      { rank: 4, name: 'Quang Huy', pts: 20, win: 1, diff: '-1', status: '4th Place' },
      { rank: 5, name: 'Thu Ha', pts: 17, win: 0, diff: '-4', status: 'Consolation' },
    ]);
    setHasSimulated(true);
  };

  const handleReset = () => {
    setMatches([
      {
        id: 'm1',
        round: 'Round 1 · Court 1',
        court: 'Court 1',
        player1: 'Minh Anh & Tuan Kiet',
        player2: 'Hoang Nam & Bao Chau',
        score1: 11,
        score2: 8,
        status: 'completed',
        winner: 1,
      },
      {
        id: 'm2',
        round: 'Round 1 · Court 2',
        court: 'Court 2',
        player1: 'Thu Ha & Duc Long',
        player2: 'Khanh Linh & Quang Huy',
        score1: 9,
        score2: 11,
        status: 'completed',
        winner: 2,
      },
      {
        id: 'm3',
        round: 'Round 2 · Court 1',
        court: 'Court 1',
        player1: 'Minh Anh & Khanh Linh',
        player2: 'Tuan Kiet & Quang Huy',
        score1: 10,
        score2: 9,
        status: 'live',
      },
      {
        id: 'm4',
        round: 'Round 2 · Court 2',
        court: 'Court 2',
        player1: 'Hoang Nam & Thu Ha',
        player2: 'Bao Chau & Duc Long',
        score1: 0,
        score2: 0,
        status: 'upcoming',
      },
    ]);
    setLeaderboard([
      { rank: 1, name: 'Minh Anh', pts: 21, win: 2, diff: '+4', status: 'In Final' },
      { rank: 2, name: 'Khanh Linh', pts: 21, win: 2, diff: '+3', status: 'In Final' },
      { rank: 3, name: 'Quang Huy', pts: 20, win: 1, diff: '+1', status: 'Semis' },
      { rank: 4, name: 'Tuan Kiet', pts: 20, win: 1, diff: '0', status: 'Semis' },
      { rank: 5, name: 'Thu Ha', pts: 17, win: 0, diff: '-4', status: 'Consolation' },
    ]);
    setHasSimulated(false);
  };

  return (
    <section id="simulator" className="py-24 bg-[#eff8f3] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-black uppercase tracking-widest text-[#087a46] bg-white px-3.5 py-1.5 rounded-full border border-[#d6e8de] shadow-sm">
            {language === 'en' ? 'INTERACTIVE TOURNAMENT SIMULATOR' : 'MÔ PHỎNG GIẢI ĐẤU TRỰC TIẾP'}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#073f2b] tracking-tight mt-4 mb-4">
            {language === 'en' ? (
              <>
                See how EcoAce operates{' '}
                <span className="text-[#087a46]">in real-time.</span>
              </>
            ) : (
              <>
                Trải nghiệm điều hành giải{' '}
                <span className="text-[#087a46]">ngay trên trình duyệt.</span>
              </>
            )}
          </h2>
          <p className="text-base sm:text-lg text-[#4c665d]">
            {language === 'en'
              ? 'Try the interactive organizer console below. Test live match scorekeeper entry, automatic court rotation, and instant standings calculations.'
              : 'Trực tiếp trải nghiệm bảng điều hành: xem ghép trận tự động, chấm điểm trận đấu và bảng xếp hạng tự động nhảy điểm.'}
          </p>
        </div>

        {/* Console Container */}
        <div className="bg-white rounded-3xl border border-[#d6e8de] shadow-[0_20px_50px_rgba(7,63,43,0.08)] overflow-hidden">
          
          {/* Top Control Bar with Tabs */}
          <div className="p-4 sm:p-6 border-b border-[#d6e8de] bg-[#f7fbf8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            
            {/* Format Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
              <button
                onClick={() => setActiveTab('mixer')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  activeTab === 'mixer'
                    ? 'bg-[#073f2b] text-[#c9f45b] shadow-sm'
                    : 'bg-white text-[#4c665d] hover:bg-[#eff8f3] border border-[#d6e8de]'
                }`}
              >
                {language === 'en' ? 'Rotating Mixer (4 Courts)' : 'Cá nhân xoay cặp (4 Sân)'}
              </button>
              <button
                onClick={() => setActiveTab('knockout')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  activeTab === 'knockout'
                    ? 'bg-[#073f2b] text-[#c9f45b] shadow-sm'
                    : 'bg-white text-[#4c665d] hover:bg-[#eff8f3] border border-[#d6e8de]'
                }`}
              >
                {language === 'en' ? 'Single Elimination' : 'Loại trực tiếp (Knockout)'}
              </button>
              <button
                onClick={() => setActiveTab('roundrobin')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  activeTab === 'roundrobin'
                    ? 'bg-[#073f2b] text-[#c9f45b] shadow-sm'
                    : 'bg-white text-[#4c665d] hover:bg-[#eff8f3] border border-[#d6e8de]'
                }`}
              >
                {language === 'en' ? 'Round Robin Pools' : 'Chia bảng vòng tròn'}
              </button>
            </div>

            {/* Simulation Action Controls */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              {!hasSimulated ? (
                <button
                  onClick={handleScoreUpdate}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#087a46] hover:bg-[#00a85d] text-white text-xs font-extrabold shadow-sm transition-all"
                >
                  <Flame className="w-3.5 h-3.5 text-[#c9f45b]" />
                  <span>{language === 'en' ? 'Simulate Next Game Point' : 'Nhập điểm kết thúc trận'}</span>
                </button>
              ) : (
                <button
                  onClick={handleReset}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#d6e8de] hover:bg-[#eff8f3] text-[#073f2b] text-xs font-bold transition-all"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-[#087a46]" />
                  <span>{language === 'en' ? 'Reset Demo' : 'Đặt lại dữ liệu'}</span>
                </button>
              )}
            </div>

          </div>

          {/* Main Interactive Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#d6e8de]">
            
            {/* Left: Live Match Operations Feed (7 Cols) */}
            <div className="lg:col-span-7 p-6 sm:p-8">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="text-base font-extrabold text-[#073f2b] flex items-center gap-2">
                    <span>{language === 'en' ? 'Live Courts & Match Queue' : 'Điều phối sân & Lượt đấu'}</span>
                    <span className="w-2 h-2 rounded-full bg-[#00a85d] animate-pulse" />
                  </h3>
                  <p className="text-xs text-[#4c665d] mt-0.5">
                    {language === 'en'
                      ? 'Referees enter points; spectators view changes in milliseconds.'
                      : 'Trọng tài nhập điểm qua web, người xem thấy kết quả trong tích tắc.'}
                  </p>
                </div>
                <span className="text-[11px] font-extrabold text-[#075c39] bg-[#eff8f3] px-2.5 py-1 rounded-full border border-[#d6e8de]">
                  {language === 'en' ? 'Auto Court Rotation: ON' : 'Tự động đảo sân: BẬT'}
                </span>
              </div>

              {/* Match Cards */}
              <div className="space-y-3">
                {matches.map((match) => (
                  <div
                    key={match.id}
                    className={`p-4 rounded-2xl border transition-all ${
                      match.status === 'live'
                        ? 'bg-[#eaf9f1] border-[#087a46] shadow-md ring-1 ring-[#087a46]'
                        : match.status === 'completed'
                        ? 'bg-white border-[#d6e8de]'
                        : 'bg-[#f7fbf8] border-dashed border-[#d6e8de]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-bold text-[#073f2b]">{match.round}</span>
                      {match.status === 'live' && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-black text-[#087a46] uppercase bg-white px-2 py-0.5 rounded-full border border-[#bfe8d1]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#087a46] animate-ping" />
                          {language === 'en' ? 'LIVE NOW' : 'ĐANG ĐẤU'}
                        </span>
                      )}
                      {match.status === 'completed' && (
                        <span className="text-[10px] font-bold text-[#4c665d] bg-[#eff8f3] px-2 py-0.5 rounded">
                          {language === 'en' ? 'FINAL SCORE' : 'ĐÃ KẾT THÚC'}
                        </span>
                      )}
                      {match.status === 'upcoming' && (
                        <span className="text-[10px] font-bold text-[#71877e]">
                          {language === 'en' ? 'UPCOMING' : 'CHỜ SÂN'}
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-12 items-center gap-3">
                      {/* Team 1 */}
                      <div className="col-span-5 flex items-center justify-between">
                        <span className={`text-xs font-semibold ${match.winner === 1 ? 'font-bold text-[#073f2b]' : 'text-[#34584a]'}`}>
                          {match.player1}
                        </span>
                      </div>

                      {/* Score Box */}
                      <div className="col-span-2 flex items-center justify-center gap-1.5 text-center font-black">
                        <span className={`px-2 py-1 rounded text-sm min-w-[26px] ${match.winner === 1 ? 'bg-[#073f2b] text-[#c9f45b]' : 'bg-[#eff8f3] text-[#073f2b]'}`}>
                          {match.score1}
                        </span>
                        <span className="text-xs text-[#71877e]">-</span>
                        <span className={`px-2 py-1 rounded text-sm min-w-[26px] ${match.winner === 2 ? 'bg-[#073f2b] text-[#c9f45b]' : 'bg-[#eff8f3] text-[#073f2b]'}`}>
                          {match.score2}
                        </span>
                      </div>

                      {/* Team 2 */}
                      <div className="col-span-5 flex items-center justify-between">
                        <span className={`text-xs font-semibold text-right w-full ${match.winner === 2 ? 'font-bold text-[#073f2b]' : 'text-[#34584a]'}`}>
                          {match.player2}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>

            {/* Right: Live Standings & Podium Calculation (5 Cols) */}
            <div className="lg:col-span-5 p-6 sm:p-8 bg-[#f7fbf8]">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="text-base font-extrabold text-[#073f2b] flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-[#087a46]" />
                    <span>{language === 'en' ? 'Real-Time Standings' : 'Bảng xếp hạng trực tiếp'}</span>
                  </h3>
                  <p className="text-xs text-[#4c665d] mt-0.5">
                    {language === 'en' ? 'Auto-ranked by Points & Differential' : 'Tự động xếp hạng theo Điểm & Hiệu số'}
                  </p>
                </div>
              </div>

              {/* Leaderboard Table */}
              <div className="rounded-2xl bg-white border border-[#d6e8de] overflow-hidden shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#eff8f3] border-b border-[#d6e8de] text-[10px] font-black uppercase text-[#4c665d]">
                    <tr>
                      <th className="py-2.5 px-3">#</th>
                      <th className="py-2.5 px-2">{language === 'en' ? 'Athlete' : 'Vận động viên'}</th>
                      <th className="py-2.5 px-2 text-center">{language === 'en' ? 'Pts' : 'Điểm'}</th>
                      <th className="py-2.5 px-2 text-center">{language === 'en' ? 'Diff' : '+/-'}</th>
                      <th className="py-2.5 px-3 text-right">{language === 'en' ? 'Status' : 'Trạng thái'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#eff8f3]">
                    {leaderboard.map((row) => (
                      <tr key={row.name} className="hover:bg-[#f7fbf8] transition-colors">
                        <td className="py-2.5 px-3 font-bold text-[#073f2b]">
                          {row.rank === 1 ? (
                            <span className="w-5 h-5 rounded-full bg-[#c9f45b] text-[#073f2b] flex items-center justify-center font-black text-[10px]">
                              1
                            </span>
                          ) : (
                            row.rank
                          )}
                        </td>
                        <td className="py-2.5 px-2 font-bold text-[#102d23]">{row.name}</td>
                        <td className="py-2.5 px-2 text-center font-black text-[#087a46]">{row.pts}</td>
                        <td className="py-2.5 px-2 text-center font-semibold text-[#4c665d]">{row.diff}</td>
                        <td className="py-2.5 px-3 text-right">
                          <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                            row.rank <= 2
                              ? 'bg-[#e5f8ed] text-[#075c39]'
                              : 'bg-[#eff8f3] text-[#71877e]'
                          }`}>
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Bottom Callout */}
              <div className="mt-5 p-4 rounded-2xl bg-[#073f2b] text-white flex items-center justify-between gap-3">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-[#c9f45b]">
                    {language === 'en' ? 'Custom Tournament Rules?' : 'Cần luật đấu riêng cho giải?'}
                  </span>
                  <span className="text-[11px] text-[#bed7cc]">
                    {language === 'en' ? 'Support for games to 11, 15, or 21' : 'Hỗ trợ điểm chạm 11, 15, 21 điểm'}
                  </span>
                </div>
                <button
                  onClick={() => onOpenContact('simulator-bottom')}
                  className="px-3.5 py-1.5 rounded-lg bg-[#c9f45b] text-[#073f2b] font-black text-xs hover:bg-[#d8f87e] transition-all whitespace-nowrap"
                >
                  {language === 'en' ? 'Book Demo' : 'Tư vấn'}
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
