import React, { useState } from 'react';
import { Icon } from '../components/Icon';
import { PIPELINE_STAGES } from '../data/mockData';
import { formatIDR } from '../utils/format';

/**
 * Halaman Pipeline CRM Kanban interaktif:
 * - Mendukung drag & drop antar tahap pada desktop
 * - Mendukung pemindahan tahap via tombol/dropdown pada setiap kartu (ramah mobile & aksesibilitas)
 * - Klik kartu untuk membuka modal 360° prospek & catatan follow-up
 */
export function PipelinePage({
  leads,
  product,
  onMoveStage,
  onOpenLead,
  onOpenAddLead,
}) {
  const [dragId, setDragId] = useState(null);
  const [dragOverStage, setDragOverStage] = useState(null);
  const [priorityFilter, setPriorityFilter] = useState('Semua');

  const visibleLeads = leads.filter((l) => {
    const matchService = product === 'Semua layanan' || l.service === product;
    const matchPriority = priorityFilter === 'Semua' || l.priority === priorityFilter;
    return matchService && matchPriority;
  });

  const totalPipelineValue = visibleLeads.reduce((sum, l) => sum + l.estimatedValue, 0);

  return (
    <div className="crmPage">
      <div className="crmToolbar">
        <div className="crmSummary">
          <span>
            <b>{visibleLeads.length}</b> Prospek tampil
          </span>
          <span>
            Potensi total <b>{formatIDR(totalPipelineValue)}</b>
          </span>
        </div>

        <div className="crmActions">
          <div className="chipGroup" role="group" aria-label="Filter prioritas">
            {['Semua', 'Tinggi', 'Sedang', 'Normal'].map((p) => (
              <button
                key={p}
                className={'filterChip ' + (priorityFilter === p ? 'active' : '')}
                onClick={() => setPriorityFilter(p)}
              >
                {p}
              </button>
            ))}
          </div>
          <button className="primary" onClick={onOpenAddLead}>
            <Icon name="plus" size={14} />
            Tambah prospek
          </button>
        </div>
      </div>

      <div className="kanbanBoard">
        {PIPELINE_STAGES.map((stage) => {
          const items = visibleLeads.filter((l) => l.stage === stage.id);
          const stageSum = items.reduce((s, l) => s + l.estimatedValue, 0);

          return (
            <section
              key={stage.id}
              className={'kanbanCol ' + (dragOverStage === stage.id ? 'dragOver' : '')}
              aria-label={stage.label}
              onDragOver={(e) => {
                e.preventDefault();
                if (dragOverStage !== stage.id) setDragOverStage(stage.id);
              }}
              onDragLeave={() => {
                if (dragOverStage === stage.id) setDragOverStage(null);
              }}
              onDrop={(e) => {
                e.preventDefault();
                const leadId = e.dataTransfer.getData('text/plain') || dragId;
                if (leadId) onMoveStage(leadId, stage.id);
                setDragId(null);
                setDragOverStage(null);
              }}
            >
              <header className="kanbanColHead">
                <div className="kanbanTitle">
                  <i style={{ background: stage.accent }} />
                  <h2>{stage.label}</h2>
                  <span className="countBadge">{items.length}</span>
                </div>
                <small>{formatIDR(stageSum)}</small>
              </header>

              <div className="kanbanCards">
                {items.map((lead) => (
                  <article
                    key={lead.id}
                    className={'dealCard ' + (dragId === lead.id ? 'dragging' : '')}
                    draggable
                    onDragStart={(e) => {
                      setDragId(lead.id);
                      e.dataTransfer.setData('text/plain', lead.id);
                    }}
                    onDragEnd={() => {
                      setDragId(null);
                      setDragOverStage(null);
                    }}
                  >
                    <div className="dealTop">
                      <span className={'priorityTag p-' + lead.priority.toLowerCase()}>
                        {lead.priority}
                      </span>
                      <span className="dealId">{lead.id}</span>
                    </div>

                    <button
                      className="dealBodyBtn"
                      onClick={() => onOpenLead(lead)}
                    >
                      <h3>{lead.name}</h3>
                      <p>{lead.service} · {lead.channel}</p>
                      <strong>{formatIDR(lead.estimatedValue)}</strong>
                    </button>

                    <div className="dealFoot">
                      <span className="dealAgent">PIC: {lead.agent}</span>
                      <select
                        aria-label={'Pindah tahap ' + lead.name}
                        className="stageSelect"
                        value={lead.stage}
                        onChange={(e) => onMoveStage(lead.id, e.target.value)}
                      >
                        {PIPELINE_STAGES.map((st) => (
                          <option key={st.id} value={st.id}>
                            {st.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </article>
                ))}
                {!items.length && (
                  <p className="kanbanEmpty">Belum ada prospek di tahap ini.</p>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
