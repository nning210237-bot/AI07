'use client';

import { useMemo, useState } from 'react';
import { buildClinicalPrompt, BuilderForm, modes } from '@/lib/prompt';

const defaults: BuilderForm = {
  title: '成人語言障礙評估結果解釋與家屬溝通',
  topic: '成人語言障礙評估',
  mode: 'OSCE',
  learnerLevel: 'PGY',
  duration: '8-10分鐘',
  difficulty: '中等',
  setting: '復健科門診或病房，家屬前來了解中風後語言評估結果。',
  learnerRole: '語言治療師',
  patientRole: '病人家屬',
  personality: '焦慮、擔心、容易自責，但願意配合',
  evaluationCount: 20
};

export default function BuilderPage() {
  const [form, setForm] = useState<BuilderForm>(defaults);
  const [activeTab, setActiveTab] = useState<'builder' | 'prompt' | 'preview'>('builder');
  const prompt = useMemo(() => buildClinicalPrompt(form), [form]);

  const update = <K extends keyof BuilderForm>(key: K, value: BuilderForm[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <main className="min-h-screen flex">
      <aside className="w-72 bg-white border-r border-gray-200 p-6 hidden lg:block">
        <div className="text-2xl font-black mb-1">TeachFlow AI</div>
        <div className="text-sm text-gray-500 mb-8">Clinical Assessment Builder</div>
        {['Teacher Builder', '案例庫', 'Prompt Center', '學生作答', 'Dashboard'].map((item, i) => (
          <div key={item} className={`rounded-xl px-4 py-3 mb-2 font-semibold ${i === 0 ? 'bg-pink-100 text-pink-900' : 'text-gray-700 hover:bg-gray-50'}`}>{item}</div>
        ))}
      </aside>

      <section className="flex-1 p-6 lg:p-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold">AI Clinical Assessment Builder</h1>
            <p className="text-gray-600 mt-1">建立 OSCE、CbD、Mini-CEX、DOPS、EPA 與 ad-hoc EPA 教案。</p>
          </div>
          <button className="btn-primary" onClick={() => navigator.clipboard.writeText(prompt)}>複製完整 Prompt</button>
        </div>

        <div className="card p-2 flex gap-2 mb-6 w-fit">
          <Tab label="Builder" active={activeTab === 'builder'} onClick={() => setActiveTab('builder')} />
          <Tab label="Prompt" active={activeTab === 'prompt'} onClick={() => setActiveTab('prompt')} />
          <Tab label="Preview" active={activeTab === 'preview'} onClick={() => setActiveTab('preview')} />
        </div>

        {activeTab === 'builder' && (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="card p-6 xl:col-span-2">
              <h2 className="text-xl font-bold mb-5">教案設定</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="教案名稱"><input className="input" value={form.title} onChange={(e) => update('title', e.target.value)} /></Field>
                <Field label="主題"><input className="input" value={form.topic} onChange={(e) => update('topic', e.target.value)} /></Field>
                <Field label="評核模式"><select className="input" value={form.mode} onChange={(e) => update('mode', e.target.value as BuilderForm['mode'])}>{modes.map((m) => <option key={m}>{m}</option>)}</select></Field>
                <Field label="適用對象"><select className="input" value={form.learnerLevel} onChange={(e) => update('learnerLevel', e.target.value)}><option>UGY</option><option>PGY</option><option>R1</option><option>R2</option><option>新進人員</option><option>跨專業團隊</option></select></Field>
                <Field label="建議時間"><select className="input" value={form.duration} onChange={(e) => update('duration', e.target.value)}><option>5分鐘</option><option>8-10分鐘</option><option>10-15分鐘</option><option>15-20分鐘</option></select></Field>
                <Field label="難度"><select className="input" value={form.difficulty} onChange={(e) => update('difficulty', e.target.value)}><option>基礎</option><option>中等</option><option>進階</option><option>高階</option></select></Field>
                <Field label="學員角色"><input className="input" value={form.learnerRole} onChange={(e) => update('learnerRole', e.target.value)} /></Field>
                <Field label="互動角色"><input className="input" value={form.patientRole} onChange={(e) => update('patientRole', e.target.value)} /></Field>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-4">
                <Field label="情境設定"><textarea className="input min-h-28" value={form.setting} onChange={(e) => update('setting', e.target.value)} /></Field>
                <Field label="互動角色人格"><textarea className="input min-h-24" value={form.personality} onChange={(e) => update('personality', e.target.value)} /></Field>
                <Field label="評核項目數量"><input type="number" min={5} max={40} className="input" value={form.evaluationCount} onChange={(e) => update('evaluationCount', Number(e.target.value))} /></Field>
              </div>
            </div>

            <div className="card p-6">
              <h2 className="text-xl font-bold mb-4">生成內容</h2>
              {['Station資訊', 'Candidate Instructions', 'Examiner Instructions', '情境設定', '個案背景', '疾病史', '評估資料', 'Persona', 'Knowledge Base', 'Dialogue Rules', 'Example Conversation', 'Evaluation Checklist', 'Global Rating', 'AI Feedback', 'ILP建議'].map((item) => (
                <div key={item} className="flex items-center gap-2 mb-3 text-sm"><span className="h-2 w-2 rounded-full bg-pink-500" />{item}</div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'prompt' && <textarea className="card w-full min-h-[680px] p-6 text-sm leading-7" value={prompt} readOnly />}

        {activeTab === 'preview' && (
          <div className="card p-8">
            <h2 className="text-2xl font-bold mb-4">教案預覽</h2>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <Info label="教案名稱" value={form.title} />
              <Info label="評核模式" value={form.mode} />
              <Info label="主題" value={form.topic} />
              <Info label="適用對象" value={form.learnerLevel} />
              <Info label="時間" value={form.duration} />
              <Info label="難度" value={form.difficulty} />
            </div>
            <div className="mt-6 p-5 rounded-2xl bg-pink-50 border border-pink-100">
              <div className="font-bold mb-2">下一步</div>
              <p className="text-gray-700">複製 Prompt 後貼入 AI，即可產生完整臨床互動評核教案。下一版將加入 API 直接生成、儲存案例庫與學生端互動。</p>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block"><div className="font-semibold mb-2">{label}</div>{children}</label>;
}

function Tab({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return <button onClick={onClick} className={`px-4 py-2 rounded-xl font-bold ${active ? 'bg-pink-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}>{label}</button>;
}

function Info({ label, value }: { label: string; value: string }) {
  return <div className="rounded-xl border border-gray-200 p-4 bg-white"><div className="text-gray-500 mb-1">{label}</div><div className="font-bold">{value}</div></div>;
}
