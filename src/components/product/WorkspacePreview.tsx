import { useState } from 'react';
import {
  CLIENT_CREDENTIAL_ROWS,
  GATEWAY_CONFIG_ROWS,
  MODEL_ENDPOINT_ROWS,
  USAGE_LOG_METRICS,
  USAGE_LOG_ROWS,
  WORKSPACE_TABS,
  type WorkspaceTabId
} from '../../data/productContent';
import { Container, Panel } from '../ui/Panel';
import { SectionHeading } from '../ui/SectionHeading';

export function WorkspacePreview() {
  const [activeTab, setActiveTab] = useState<WorkspaceTabId>('models');
  const currentTab = WORKSPACE_TABS.find((t) => t.id === activeTab) ?? WORKSPACE_TABS[0];

  return (
    <Panel
      id="workspace-preview"
      variant="light"
      label="Application workspace preview"
      className="scroll-mt-20 py-20 sm:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow="APPLICATION WORKSPACE PREVIEW"
          title="Centralized Administration Across Models, Clients, and Gateways"
          description="Inspect how platform teams organize endpoint inventories, review credential metadata, and track gateway configuration records."
          tone="light"
        />

        <div className="mt-12 rounded-[26px] border border-slate-200/90 bg-white p-4 shadow-soft sm:p-6 lg:p-8">
          {/* Disclaimer & Tablist Header */}
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Workspace preview modules"
              className="flex flex-wrap gap-2"
            >
              {WORKSPACE_TABS.map((tab) => {
                const selected = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`tab-${tab.id}`}
                    aria-selected={selected}
                    aria-controls={`panel-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                      selected
                        ? 'bg-ink text-white shadow-sm'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-orange-300 hover:bg-orange-50/60 hover:text-orange-700'
                    }`}
                  >
                    <span className="sm:hidden">{tab.shortLabel}</span>
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-[11px] font-semibold text-orange-800">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" aria-hidden="true" />
              Illustrative Interface Preview
            </span>
          </div>

          <p className="mt-4 text-sm text-slate-600">{currentTab.summary}</p>

          {/* Tab Panels */}
          <div
            role="tabpanel"
            id={`panel-${activeTab}`}
            aria-labelledby={`tab-${activeTab}`}
            className="mt-6"
          >
            {activeTab === 'models' && (
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                  <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-4 py-3.5">Endpoint</th>
                      <th className="px-4 py-3.5">Provider Reference</th>
                      <th className="px-4 py-3.5">Environment</th>
                      <th className="px-4 py-3.5">Owner</th>
                      <th className="px-4 py-3.5">Config Version</th>
                      <th className="px-4 py-3.5">Documentation Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {MODEL_ENDPOINT_ROWS.map((row) => (
                      <tr key={row.endpoint} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3.5 font-mono text-xs font-semibold text-navy">
                          {row.endpoint}
                        </td>
                        <td className="px-4 py-3.5 text-slate-700">{row.provider}</td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              row.environment === 'Production'
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-amber-50 text-amber-700'
                            }`}
                          >
                            {row.environment}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-slate-700">{row.owner}</td>
                        <td className="px-4 py-3.5 font-mono text-xs text-slate-700">
                          {row.version}
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                            {row.docStatus}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'clients' && (
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full min-w-[740px] border-collapse text-left text-sm">
                  <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-4 py-3.5">Registered Client Name</th>
                      <th className="px-4 py-3.5">Credential Label (Masked)</th>
                      <th className="px-4 py-3.5">Access Scope</th>
                      <th className="px-4 py-3.5">Expiration Date</th>
                      <th className="px-4 py-3.5">Lifecycle Status</th>
                      <th className="px-4 py-3.5">Last Audited By</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {CLIENT_CREDENTIAL_ROWS.map((row) => (
                      <tr key={row.client} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3.5 font-mono text-xs font-semibold text-navy">
                          {row.client}
                        </td>
                        <td className="px-4 py-3.5 font-mono text-xs text-slate-700">
                          {row.label}
                        </td>
                        <td className="px-4 py-3.5 font-mono text-xs text-slate-600">
                          {row.scope}
                        </td>
                        <td className="px-4 py-3.5 font-mono text-xs text-slate-700">
                          {row.expires}
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              row.status === 'Active'
                                ? 'bg-emerald-50 text-emerald-700'
                                : row.status === 'Rotation Scheduled'
                                  ? 'bg-amber-50 text-amber-700'
                                  : 'bg-rose-50 text-rose-700'
                            }`}
                          >
                            {row.status}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-slate-700">{row.auditedBy}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'gateway' && (
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full min-w-[700px] border-collapse text-left text-sm">
                  <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-4 py-3.5">Configuration Record</th>
                      <th className="px-4 py-3.5">Routing Reference</th>
                      <th className="px-4 py-3.5">Request Limit Metadata</th>
                      <th className="px-4 py-3.5">Approval Status</th>
                      <th className="px-4 py-3.5">Change Note</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {GATEWAY_CONFIG_ROWS.map((row) => (
                      <tr key={row.record} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3.5 font-semibold text-navy">{row.record}</td>
                        <td className="px-4 py-3.5 font-mono text-xs text-slate-700">
                          {row.routingRef}
                        </td>
                        <td className="px-4 py-3.5 font-mono text-xs text-slate-700">
                          {row.limitMeta}
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              row.approval === 'Approved'
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-amber-50 text-amber-700'
                            }`}
                          >
                            {row.approval}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-slate-600">{row.changeNote}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'usage' && (
              <div className="space-y-5">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {USAGE_LOG_METRICS.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                    >
                      <p className="text-xs font-medium text-slate-500">{metric.label}</p>
                      <p className="mt-1.5 font-display text-2xl font-bold text-navy">
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="overflow-x-auto rounded-2xl border border-slate-200">
                  <table className="w-full min-w-[700px] border-collapse text-left text-sm">
                    <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <tr>
                        <th className="px-4 py-3.5">Endpoint</th>
                        <th className="px-4 py-3.5">Reporting Period</th>
                        <th className="px-4 py-3.5">Recorded Volume</th>
                        <th className="px-4 py-3.5">Response Status Breakdown</th>
                        <th className="px-4 py-3.5">Observed Latency</th>
                        <th className="px-4 py-3.5">Error Records</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {USAGE_LOG_ROWS.map((row) => (
                        <tr key={row.endpoint} className="hover:bg-slate-50/70">
                          <td className="px-4 py-3.5 font-mono text-xs font-semibold text-navy">
                            {row.endpoint}
                          </td>
                          <td className="px-4 py-3.5 font-mono text-xs text-slate-600">
                            {row.period}
                          </td>
                          <td className="px-4 py-3.5 font-mono text-xs font-semibold text-navy">
                            {row.requests}
                          </td>
                          <td className="px-4 py-3.5 text-slate-700">{row.statusBreakdown}</td>
                          <td className="px-4 py-3.5 font-mono text-xs font-semibold text-orange-700">
                            {row.latency}
                          </td>
                          <td className="px-4 py-3.5 font-mono text-xs text-slate-700">
                            {row.errors}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Mandatory Disclaimer Caption */}
          <p className="mt-5 text-xs font-medium text-slate-500">
            Illustrative Interface Preview &mdash; Sample administrative records shown for
            demonstration purposes.
          </p>
        </div>
      </Container>
    </Panel>
  );
}
