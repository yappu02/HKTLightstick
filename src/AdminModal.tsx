import React, { useState } from 'react';
import { Member, Language } from './types';
import { NAMED_COLORS } from './constants';
import { X, Plus, Trash2, Save, Image as ImageIcon, Globe } from 'lucide-react';

const ADMIN_TRANSLATIONS = {
  KR: {
    title: 'Admin / 멤버 관리',
    back: '뒤로가기',
    save: '저장 (Save)',
    close: '닫기 (Close)',
    profileImage: '프로필 이미지 URL',
    uploadImage: '사진 파일 업로드',
    nameKr: '이름 (KR)',
    nameJp: '이름 (JP)',
    nameEn: '이름 (EN)',
    team: '소속 팀 (Team)',
    teamTrainee: 'Trainee (연구생)',
    graduation: '졸업 일자 (Graduation)',
    graduationHint: '설정된 날짜가 지나면 리스트에서 사라집니다.',
    colors: '응원봉 색상 (Colors)',
    delete: '멤버 삭제 (Delete)',
    emptyState: '수정할 멤버를 선택하거나 추가하세요.',
    newMember: '새 멤버'
  },
  JP: {
    title: 'Admin / メンバー管理',
    back: '戻る',
    save: '保存 (Save)',
    close: '閉じる (Close)',
    profileImage: 'プロフィール画像 URL',
    uploadImage: '画像ファイルアップロード',
    nameKr: '名前 (KR)',
    nameJp: '名前 (JP)',
    nameEn: '名前 (EN)',
    team: '所属チーム (Team)',
    teamTrainee: 'Trainee (研究生)',
    graduation: '卒業日 (Graduation)',
    graduationHint: '設定された日付を過ぎるとリストから消えます。',
    colors: 'ペンライトカラー (Colors)',
    delete: 'メンバー削除 (Delete)',
    emptyState: '編集するメンバーを選択するか、追加してください。',
    newMember: '新メンバー'
  },
  EN: {
    title: 'Admin / Member Management',
    back: 'Back',
    save: 'Save',
    close: 'Close',
    profileImage: 'Profile Image URL',
    uploadImage: 'Upload Image File',
    nameKr: 'Name (KR)',
    nameJp: 'Name (JP)',
    nameEn: 'Name (EN)',
    team: 'Team',
    teamTrainee: 'Trainee',
    graduation: 'Graduation Date',
    graduationHint: 'Disappears from the list after the set date.',
    colors: 'Lightstick Colors',
    delete: 'Delete Member',
    emptyState: 'Select a member to edit or add a new one.',
    newMember: 'New Member'
  }
};

interface AdminModalProps {
  members: Member[];
  onSave: (members: Member[]) => void;
  onClose: () => void;
  lang: Language;
  onChangeLang: () => void;
}

export function AdminModal({ members, onSave, onClose, lang, onChangeLang }: AdminModalProps) {
  const t = ADMIN_TRANSLATIONS[lang] || ADMIN_TRANSLATIONS.KR;
  const [editingMembers, setEditingMembers] = useState<Member[]>([...members]);
  const [selectedMemberIdx, setSelectedMemberIdx] = useState<number | null>(null);

  const handleUpdate = (idx: number, updates: Partial<Member>) => {
    const next = [...editingMembers];
    next[idx] = { ...next[idx], ...updates };
    setEditingMembers(next);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && selectedMemberIdx !== null) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          handleUpdate(selectedMemberIdx, { image: reader.result });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const selectedMember = selectedMemberIdx !== null ? editingMembers[selectedMemberIdx] : null;

  const handleAddMember = () => {
    const newMember: Member = {
      id: `custom-${Date.now()}`,
      name: { KR: '새 멤버', JP: '新メンバー', EN: 'New Member' },
      team: 'Trainee',
      colors: ['#FFFFFF', '#FFFFFF'],
      image: 'https://via.placeholder.com/150',
      isCustom: true
    };
    setEditingMembers([...editingMembers, newMember]);
    setSelectedMemberIdx(editingMembers.length);
  };

  const handleDelete = (idx: number) => {
    const next = editingMembers.filter((_, i) => i !== idx);
    setEditingMembers(next);
    if (selectedMemberIdx === idx) setSelectedMemberIdx(null);
    else if (selectedMemberIdx !== null && selectedMemberIdx > idx) setSelectedMemberIdx(selectedMemberIdx - 1);
  };

  return (
    <div className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm flex items-center justify-center p-0 md:p-4">
      <div className="bg-white md:rounded-2xl shadow-2xl w-full max-w-4xl h-[100dvh] md:h-[85vh] flex flex-col md:flex-row overflow-hidden relative">
        {/* Sidebar */}
        <div className={`w-full md:w-1/3 border-b md:border-b-0 md:border-r border-gray-100 bg-gray-50 flex-col h-full md:h-auto ${selectedMemberIdx !== null ? 'hidden md:flex' : 'flex'}`}>
          <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-white shrink-0">
            <h2 className="font-bold text-lg">{t.title}</h2>
            <div className="flex items-center gap-2">
              <button 
                onClick={onChangeLang}
                className="flex items-center justify-center p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <Globe className="w-5 h-5 text-[#121212]" />
                <span className="ml-1 text-xs font-bold w-4 text-center">{lang === 'EN' ? 'E' : lang === 'KR' ? 'K' : 'J'}</span>
              </button>
              <button onClick={handleAddMember} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-blue-600">
                <Plus className="w-5 h-5" />
              </button>
              <button onClick={onClose} className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors">
                 <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto w-full">
            {editingMembers.map((m, i) => (
              <button 
                key={m.id}
                onClick={() => setSelectedMemberIdx(i)}
                className={`w-full text-left p-3 border-b border-gray-100 hover:bg-gray-100 flex items-center gap-3 transition-colors ${selectedMemberIdx === i ? 'bg-blue-50 border-blue-200' : ''}`}
              >
                <img src={m.image} alt="profile" className="w-10 h-10 rounded-full object-cover object-top shrink-0 bg-white shadow-sm border border-gray-200" />
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-sm truncate">{m.name[lang] || m.name.KR}</div>
                  <div className="text-xs text-gray-500 truncate">{m.team}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Editor */}
        <div className={`flex-1 bg-white flex-col h-full md:h-auto ${selectedMemberIdx !== null ? 'flex' : 'hidden md:flex'}`}>
          <div className="p-4 flex justify-between md:justify-end gap-2 border-b border-gray-100 shrink-0 items-center">
             <div className="md:hidden">
               <button onClick={() => setSelectedMemberIdx(null)} className="px-3 py-2 text-sm text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50">
                 {t.back}
               </button>
             </div>
             <div className="flex gap-2">
               <button onClick={() => { onSave(editingMembers); onClose(); }} className="px-4 py-2 bg-[#121212] text-white rounded-lg font-bold hover:bg-gray-800 transition-colors flex items-center gap-2 text-sm">
                  <Save className="w-4 h-4" /> {t.save}
               </button>
               <button onClick={onClose} className="px-3 py-2 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200 flex items-center gap-2 text-sm shadow-sm font-bold text-gray-600 hidden md:flex">
                  <X className="w-4 h-4" /> {t.close}
               </button>
             </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 flex flex-col gap-6 w-full">
            {selectedMember ? (
              <div className="w-full max-w-lg mx-auto flex flex-col gap-5 sm:gap-6">
                 <div className="flex items-center gap-4 sm:gap-6 flex-wrap sm:flex-nowrap">
                    <img src={selectedMember.image} className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover object-top shadow-sm bg-gray-100 border border-gray-200 shrink-0" />
                    <div className="flex-1 flex flex-col gap-2 min-w-[200px]">
                       <label className="text-xs font-bold text-gray-500">{t.profileImage}</label>
                       <div className="flex flex-col gap-2">
                         <label className="w-full relative px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg text-sm text-center text-gray-600 hover:border-[#121212] hover:bg-gray-50 cursor-pointer transition-colors">
                           <input type="file" accept="image/*" onChange={handleImageUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                           <span className="font-bold">{t.uploadImage}</span>
                         </label>
                         <div className="flex items-center gap-2">
                           <div className="h-px bg-gray-200 flex-1"></div>
                           <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">OR</span>
                           <div className="h-px bg-gray-200 flex-1"></div>
                         </div>
                         <input 
                           type="text" 
                           value={selectedMember.image} 
                           onChange={e => handleUpdate(selectedMemberIdx!, { image: e.target.value })}
                           className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:border-[#121212] focus:ring-1 focus:ring-[#121212] outline-none"
                           placeholder="https://..."
                         />
                       </div>
                    </div>
                 </div>

                 <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-bold text-gray-500">{t.nameKr}</label>
                      <input type="text" value={selectedMember.name.KR} onChange={e => handleUpdate(selectedMemberIdx!, { name: { ...selectedMember.name, KR: e.target.value }})} className="border rounded-lg p-2 text-sm focus:border-[#121212] outline-none" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-bold text-gray-500">{t.nameJp}</label>
                      <input type="text" value={selectedMember.name.JP} onChange={e => handleUpdate(selectedMemberIdx!, { name: { ...selectedMember.name, JP: e.target.value }})} className="border rounded-lg p-2 text-sm focus:border-[#121212] outline-none" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-bold text-gray-500">{t.nameEn}</label>
                      <input type="text" value={selectedMember.name.EN} onChange={e => handleUpdate(selectedMemberIdx!, { name: { ...selectedMember.name, EN: e.target.value }})} className="border rounded-lg p-2 text-sm focus:border-[#121212] outline-none" />
                    </div>
                 </div>

                 <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1 flex flex-col gap-1">
                      <label className="text-xs font-bold text-gray-500">{t.team}</label>
                      <select 
                        value={selectedMember.team} 
                        onChange={e => handleUpdate(selectedMemberIdx!, { team: e.target.value as any })}
                        className="border rounded-lg p-2 text-sm focus:border-[#121212] outline-none"
                      >
                        <option value="H">Team H</option>
                        <option value="KIV">Team KIV</option>
                        <option value="Trainee">{t.teamTrainee}</option>
                      </select>
                    </div>

                    <div className="flex-1 flex flex-col gap-1">
                      <label className="text-xs font-bold text-gray-500">{t.graduation}</label>
                      <input 
                        type="date" 
                        value={selectedMember.graduationDate || ''} 
                        onChange={e => handleUpdate(selectedMemberIdx!, { graduationDate: e.target.value })}
                        className="border rounded-lg p-2 text-sm focus:border-[#121212] outline-none"
                      />
                      <span className="text-[10px] text-gray-400">{t.graduationHint}</span>
                    </div>
                 </div>

                 <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-gray-500">{t.colors}</label>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="flex-1 flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full border shadow-inner shrink-0" style={{ backgroundColor: selectedMember.colors[0] }} />
                        <select 
                          value={selectedMember.colors[0]} 
                          onChange={e => handleUpdate(selectedMemberIdx!, { colors: [e.target.value, selectedMember.colors[1]] })}
                          className="flex-1 border rounded-lg p-2 text-sm focus:border-[#121212] outline-none truncate"
                        >
                          {Object.keys(NAMED_COLORS).map(hex => (
                            <option key={hex} value={hex}>{NAMED_COLORS[hex]?.[lang] || hex}</option>
                          ))}
                        </select>
                      </div>
                      <div className="flex-1 flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full border shadow-inner shrink-0" style={{ backgroundColor: selectedMember.colors[1] }} />
                        <select 
                          value={selectedMember.colors[1]} 
                          onChange={e => handleUpdate(selectedMemberIdx!, { colors: [selectedMember.colors[0], e.target.value] })}
                          className="flex-1 border rounded-lg p-2 text-sm focus:border-[#121212] outline-none truncate"
                        >
                          {Object.keys(NAMED_COLORS).map(hex => (
                            <option key={hex} value={hex}>{NAMED_COLORS[hex]?.[lang] || hex}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                 </div>

                 <div className="mt-8 pt-6 border-t border-red-100 flex justify-end w-full pb-8">
                    <button onClick={() => handleDelete(selectedMemberIdx!)} className="px-4 py-2 text-red-500 hover:bg-red-50 border border-red-100 rounded-lg flex items-center gap-2 text-sm font-bold transition-colors w-full sm:w-auto justify-center">
                      <Trash2 className="w-4 h-4" /> {t.delete}
                    </button>
                 </div>

              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-gray-400 gap-3">
                <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center"><ImageIcon className="w-8 h-8 text-gray-300" /></div>
                <p className="text-sm">{t.emptyState}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
