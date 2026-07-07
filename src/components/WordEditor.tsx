import React, { useState, useEffect } from 'react';
import { ArrowLeft, Plus, Trash2, Edit, Download, Upload, Info, Check, AlertCircle } from 'lucide-react';
import { Word, AppState } from '../types';

interface WordEditorProps {
  state: AppState;
  onBack: () => void;
  onAddWord: (word: Word) => void;
  onEditWord: (word: Word) => void;
  onDeleteWord: (num: number) => void;
  onImportCustomWords: (imported: Word[]) => void;
}

const CATEGORIES = [
  'INSPECTION & VERIFICATION',
  'INSTALLATION & ASSEMBLY',
  'REMOVAL & DISASSEMBLY',
  'ADJUSTMENT & CALIBRATION',
  'OPERATION & CONTROL',
  'CLEANING & MAINTENANCE',
  'REPAIR & REPLACEMENT',
  'TESTING & EVALUATION',
  'MOVEMENT & POSITIONING',
  'MATERIALS APPLICATION',
  'OTRA / NUEVA'
];

export default function WordEditor({
  state,
  onBack,
  onAddWord,
  onEditWord,
  onDeleteWord,
  onImportCustomWords
}: WordEditorProps) {
  const customList = state.customWords || [];

  // Form Fields State
  const [enField, setEnField] = useState('');
  const [esField, setEsField] = useState('');
  const [ctxField, setCtxField] = useState('');
  const [ctxEsField, setCtxEsField] = useState('');
  const [category, setCategory] = useState('OTRA / NUEVA');

  // Editing Track
  const [editingWord, setEditingWord] = useState<Word | null>(null);

  // Status Alerts
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Auto capitalisation rules and word matching validations
  const isEnValid = enField.trim().length >= 2 && /^[A-Za-z\- ]+$/.test(enField);
  const isEsValid = esField.trim().length >= 2;
  const isCtxValid = ctxField.trim().length >= 10 && ctxField.toUpperCase().includes(enField.trim().toUpperCase());
  const isCtxEsValid = ctxEsField.trim().length >= 10;

  const isFormValid = isEnValid && isEsValid && isCtxValid && isCtxEsValid;

  useEffect(() => {
    if (successMsg) {
      const timer = setTimeout(() => setSuccessMsg(null), 3500);
      return () => clearTimeout(timer);
    }
  }, [successMsg]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    const trimmedEn = enField.trim().toUpperCase();
    const trimmedEs = esField.trim();
    const trimmedCtx = ctxField.trim().toUpperCase();
    const trimmedCtxEs = ctxEsField.trim();

    // Check for duplicates when adding a new word
    if (!editingWord) {
      const alreadyExists = customList.some(item => item.en.toUpperCase() === trimmedEn);
      if (alreadyExists) {
        setErrorMsg(`⚠️ La palabra '${trimmedEn}' ya existe en tu lista de palabras personalizadas.`);
        setTimeout(() => setErrorMsg(null), 5000);
        return;
      }
    }

    if (editingWord) {
      // Modify
      const updatedItem: Word = {
        ...editingWord,
        en: trimmedEn,
        es: trimmedEs,
        ctx: trimmedCtx,
        ctxEs: trimmedCtxEs
      };

      onEditWord(updatedItem);
      setSuccessMsg(`✓ Palabra '${trimmedEn}' editada correctamente.`);
      setEditingWord(null);
    } else {
      // Create new sequence index
      const baseLength = 180;
      const nextNum = baseLength + customList.length + 1;

      const newItem: Word = {
        num: nextNum,
        en: trimmedEn,
        es: trimmedEs,
        ctx: trimmedCtx,
        ctxEs: trimmedCtxEs
      };

      onAddWord(newItem);
      setSuccessMsg(`✓ Palabra '${trimmedEn}' agregada correctamente al hangar.`);
    }

    // Reset Form Fields preserving Category default
    setEnField('');
    setEsField('');
    setCtxField('');
    setCtxEsField('');
    setErrorMsg(null);
  };

  const handleEditClick = (word: Word) => {
    setEditingWord(word);
    setEnField(word.en);
    setEsField(word.es);
    setCtxField(word.ctx);
    setCtxEsField(word.ctxEs);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingWord(null);
    setEnField('');
    setEsField('');
    setCtxField('');
    setCtxEsField('');
  };

  const handleDeleteClick = (word: Word) => {
    const confirmDelete = window.confirm(`¿Borrar '${word.en}'? Esta acción no se puede deshacer.`);
    if (confirmDelete) {
      onDeleteWord(word.num);
      setSuccessMsg(`🗑️ Palabra '${word.en}' eliminada correctamente.`);
    }
  };

  const handleExportJson = () => {
    if (customList.length === 0) {
      alert("No tienes palabras agregadas para exportar. ¡Agrega algunas palabras primero!");
      return;
    }

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(customList, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    
    const today = new Date().toISOString().split('T')[0];
    downloadAnchor.setAttribute("download", `mma_a2_custom_words_${today}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    
    setSuccessMsg(`✓ ${customList.length} palabras exportadas. Compartí el archivo por WhatsApp.`);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (Array.isArray(parsed)) {
          // Validate structure of parsed items
          const validWords: Word[] = [];
          let indexCounter = 180 + customList.length + 1;
          let duplicatesSkipped = 0;

          parsed.forEach((item: any) => {
            if (item && typeof item === 'object' && item.en && item.es && item.ctx && item.ctxEs) {
              const textEn = item.en.trim().toUpperCase();
              
              // Evitar duplicar con BASE_WORDS u otras custom
              const alreadyExists = customList.some(w => w.en.toUpperCase() === textEn);
              if (alreadyExists) {
                duplicatesSkipped++;
              } else {
                validWords.push({
                  num: indexCounter++,
                  en: textEn,
                  es: item.es.trim(),
                  ctx: item.ctx.trim().toUpperCase(),
                  ctxEs: item.ctxEs.trim()
                });
              }
            }
          });

          if (validWords.length > 0) {
            onImportCustomWords(validWords);
            setSuccessMsg(`✓ ${validWords.length} palabras importadas.${duplicatesSkipped > 0 ? ` ${duplicatesSkipped} duplicados omitidos.` : ''}`);
          } else if (duplicatesSkipped > 0) {
            alert(`Todas las palabras del archivo ya existían en tu base de datos.`);
          } else {
            alert('⚠️ El archivo JSON no tiene el formato de diccionario MMA correcto.');
          }
        } else {
          alert('⚠️ El formato del archivo debe ser un arreglo JSON de palabras.');
        }
      } catch (err) {
        alert('⚠️ Error de lectura o archivo corrupto JSON.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6 max-w-xl mx-auto w-full pb-8">
      {/* HEADER SECTION */}
      <div className="flex justify-between items-center bg-white p-3 border border-slate-200 rounded-xl shadow-sm">
        <button
          onClick={onBack}
          className="flex items-center gap-1 py-1 px-3 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-700 font-bold text-xs cursor-pointer active:scale-95 transition-all"
        >
          <ArrowLeft size={13} /> VOLVER
        </button>
        <span className="font-extrabold text-[#003366] text-xs sm:text-sm uppercase tracking-wide">
          Custom Hangar Words: <span className="text-[#e87722]">{customList.length}</span>
        </span>
      </div>

      {/* SUCCESS & ERROR MESSAGE SYSTEM */}
      {successMsg && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-bold leading-normal flex items-start gap-2 animate-[fadeIn_0.25s_ease-out]">
          <Check size={16} className="text-emerald-600 shrink-0 mt-0.5" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-800 text-xs font-bold leading-normal flex items-start gap-1.5 animate-[fadeIn_0.25s_ease-out]">
          <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* FORM: AGREGAR NUEVA PALABRA */}
      <div className="bg-white border-2 border-[#e87722] rounded-2xl p-5 shadow-sm space-y-4">
        <h3 className="text-sm sm:text-base font-black text-[#003366] flex items-center gap-2 uppercase tracking-wide">
          <span>{editingWord ? '✏️ EDITAR PALABRA' : '➕ AGREGAR NUEVA PALABRA'}</span>
        </h3>

        <form onSubmit={handleFormSubmit} className="space-y-4">
          {/* WORD IN ENGLISH */}
          <div className="space-y-1">
            <label className="block text-[10px] font-black text-slate-500 uppercase">
              PALABRA EN INGLÉS *
            </label>
            <input
              type="text"
              value={enField}
              onChange={(e) => setEnField(e.target.value.toUpperCase())}
              placeholder="Ej: RECHARGE"
              className="w-full p-3 border-2 border-slate-200 focus:border-[#e87722] rounded-xl font-bold text-xs sm:text-sm text-[#001a33] uppercase focus:outline-none focus:ring-0 bg-white"
              required
            />
            {enField && !isEnValid && (
              <p className="text-[10px] text-red-600 font-semibold">Minimum 2 letters. No special characters except hiphens.</p>
            )}
          </div>

          {/* SPANISH TRANSLATION */}
          <div className="space-y-1">
            <label className="block text-[10px] font-black text-slate-500 uppercase">
              TRADUCCIÓN EN ESPAÑOL *
            </label>
            <input
              type="text"
              value={esField}
              onChange={(e) => setEsField(e.target.value)}
              placeholder="Ej: Recargar"
              className="w-full p-3 border-2 border-slate-200 focus:border-[#e87722] rounded-xl font-bold text-xs sm:text-sm text-[#001a33] focus:outline-none focus:ring-0 bg-white"
              required
            />
          </div>

          {/* TECHNICAL CTX */}
          <div className="space-y-1">
            <label className="block text-[10px] font-black text-slate-500 uppercase">
              ORACIÓN TÉCNICA EN INGLÉS *
            </label>
            <textarea
              value={ctxField}
              onChange={(e) => setCtxField(e.target.value.toUpperCase())}
              placeholder="Ej: RECHARGE THE BATTERY AFTER EACH FLIGHT."
              className="w-full p-3 border-2 border-slate-200 focus:border-[#e87722] rounded-xl font-mono font-semibold text-xs text-[#001a33] focus:outline-none focus:focus:ring-0 bg-white"
              rows={3}
              required
            />
            {enField && ctxField && !isCtxValid && (
              <p className="text-[10px] text-red-600 font-semibold">
                La oración debe ser de al menos 10 caracteres y DEBE contener la palabra "{enField}"
              </p>
            )}
          </div>

          {/* TECHNICAL CTX ES */}
          <div className="space-y-1">
            <label className="block text-[10px] font-black text-slate-500 uppercase">
              TRADUCCIÓN DE LA ORACIÓN EN ESPAÑOL *
            </label>
            <textarea
              value={ctxEsField}
              onChange={(e) => setCtxEsField(e.target.value)}
              placeholder="Ej: Recargue la batería después de cada vuelo."
              className="w-full p-3 border-2 border-slate-200 focus:border-[#e87722] rounded-xl font-bold text-xs text-[#001a33] focus:outline-none focus:focus:ring-0 bg-white"
              rows={3}
              required
            />
            {ctxEsField && !isCtxEsValid && (
              <p className="text-[10px] text-red-600 font-semibold">Minimum 10 characters.</p>
            )}
          </div>

          {/* SELECT CATEGORY */}
          <div className="space-y-1">
            <label className="block text-[10px] font-black text-slate-500 uppercase">
              CATEGORÍA TÉCNICA (OPCIONAL)
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full p-3 border-2 border-slate-200 focus:border-[#e87722] rounded-xl font-bold text-xs text-slate-700 bg-white"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* FORM ACTIONS */}
          <div className="flex gap-2 pt-2">
            {editingWord && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className="flex-1 py-3 px-4 border border-slate-300 rounded-xl text-xs font-bold text-slate-600 bg-slate-50 hover:bg-slate-100 transition-all cursor-pointer"
              >
                Cancelar
              </button>
            )}
            <button
              type="submit"
              disabled={!isFormValid}
              className={`flex-1 py-3 px-4 rounded-xl text-xs font-black uppercase text-white shadow-md transition-all cursor-pointer ${
                isFormValid
                  ? 'bg-emerald-600 hover:bg-emerald-700 hover:shadow-lg scale-[1.01]'
                  : 'bg-slate-300 text-slate-400 cursor-not-allowed shadow-none'
              }`}
            >
              {editingWord ? '✓ Guardar Cambios' : '✓ Agregar Palabra'}
            </button>
          </div>
        </form>
      </div>

      {/* LIST OF CUSTOM WORDS */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
        <h3 className="text-xs sm:text-sm font-black text-[#003366] uppercase tracking-wide">
          📋 TUS PALABRAS AGREGADAS ({customList.length})
        </h3>

        {customList.length === 0 ? (
          <div className="text-center p-8 text-slate-400 space-y-2">
            <Info size={28} className="mx-auto opacity-40 animate-pulse text-[#e87722]" />
            <p className="text-xs font-semibold leading-normal">
              Aún no agregaste palabras. Usá el formulario de arriba para registrar nuevos términos del hangar.
            </p>
          </div>
        ) : (
          <div className="max-h-96 overflow-y-auto space-y-2.5 pr-1">
            {customList.map((word) => (
              <div 
                key={word.num}
                className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex flex-col justify-between gap-2.5 animate-[fadeIn_0.2s_ease-out]"
              >
                <div className="space-y-0.5">
                  <div className="flex justify-between items-center">
                    <span className="font-extrabold text-[#003366] text-xs sm:text-sm">
                      {word.en}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">
                      #{word.num}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 font-bold">
                    {word.es}
                  </p>
                  <p className="text-[10px] text-slate-500 font-mono italic truncate">
                    {word.ctx}
                  </p>
                </div>

                <div className="flex justify-end gap-2 border-t border-slate-100 pt-2">
                  <button
                    type="button"
                    onClick={() => handleEditClick(word)}
                    className="flex items-center gap-1 py-1 px-2.5 border border-amber-250 bg-amber-50 hover:bg-amber-100/60 rounded-lg text-[10px] font-black text-amber-800 transition-colors cursor-pointer"
                  >
                    <Edit size={10} /> EDITAR
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteClick(word)}
                    className="flex items-center gap-1 py-1 px-2.5 border border-red-200 bg-red-50 hover:bg-red-100/60 rounded-lg text-[10px] font-black text-red-700 transition-colors cursor-pointer"
                  >
                    <Trash2 size={10} /> BORRAR
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* JSON PORTABILITY COMPARTIR ACCIONES */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
        <h3 className="text-sm font-black text-[#003366] uppercase tracking-wide flex items-center gap-1.5">
          <span>📤📥 COMPARTIR PALABRAS</span>
        </h3>
        
        <p className="text-xs text-slate-500 leading-normal mb-2 text-justify">
          Exportá tus palabras técnicas cargadas desde tu celular y compartilas con tus compañeros de hangar por WhatsApp de forma 100% offline.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <button
            onClick={handleExportJson}
            className="flex items-center justify-center gap-1.5 py-3 px-4 bg-[#003366] hover:bg-[#002244] text-white font-black text-xs uppercase rounded-xl shadow-md transition-all cursor-pointer"
          >
            <Download size={14} /> EXPORTAR PALABRAS
          </button>

          <label className="flex items-center justify-center gap-1.5 py-3 px-4 bg-[#e87722] hover:bg-[#d0681a] text-white font-black text-xs uppercase rounded-xl shadow-md transition-all cursor-pointer text-center">
            <Upload size={14} /> IMPORTAR (.JSON)
            <input
              type="file"
              accept=".json"
              className="hidden"
              onChange={handleImportJson}
            />
          </label>
        </div>

        {/* EJEMPLO DE FORMATO JSON */}
        <div className="space-y-1.5 pt-2">
          <label className="block text-[10px] font-black text-slate-400 uppercase tracking-wide">
            💡 EJEMPLO FORMATO JSON COMPARTIBLE:
          </label>
          <pre className="text-[10px] font-mono bg-slate-50 p-2.5 rounded-lg border border-slate-200 overflow-x-auto text-slate-650 leading-relaxed max-w-full">
            {`[\n  {\n    "en": "RECHARGE",\n    "es": "Recargar",\n    "ctx": "RECHARGE THE BATTERY AFTER EACH FLIGHT.",\n    "ctxEs": "Recargue la batería después de cada vuelo."\n  }\n]`}
          </pre>
        </div>
      </div>
    </div>
  );
}
