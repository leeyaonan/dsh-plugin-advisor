// 此文件交给 DSH 自带的模块加载器；React 和 Slot 均复用已运行的客户端。
window.__ModuleLoader__.load({
  id: 'dsh-plugin-advisor',
  factory(require) {
    const R = require('react'), h = R.createElement;
    const ns = 'dsh-advisor';
    const zh = {
      title: '顾问', beta: 'Beta', enabled: '启用顾问', intro: '让另一个模型检查主模型的工作。建议选择比主模型更强的模型担任顾问。',
      pickerPath: '启用后，在输入框的模型菜单中打开「本会话顾问」，选择模型和推理等级。', mode: '顾问介入方式',
      manual: '主模型按需调用', periodic: '定期审阅', modeInfo: '了解顾问介入方式',
      modeHint: '选择顾问什么时候查看主模型的工作。', manualHelp: '由主模型决定何时咨询顾问，不设固定间隔。',
      periodicHelp: '主模型不再自行调用顾问。插件每满指定步数检查一次，准备回复你前也会检查；两者重合只审一次。发现遗漏时，主模型可在同一轮补做。',
      stepTitle: '什么算一步？', stepHelp: '主模型每完成一次回复算一步，包括发起工具调用的回复。同一次回复调用多个工具也只算一步；收到新的用户消息后重新计数。',
      costHelp: '咨询时主模型会等待顾问返回。审阅材料来自当前可见的对话和工具结果，按顾问模型的容量自动取用，发送给所选提供方并计入顾问模型用量。',
      interval: '审阅间隔', steps: '步', apply: '应用', intervalHint: '每 {n} 步审阅一次。间隔越短，审阅越频繁，等待时间和顾问用量也可能增加。', intervalDraft: '上次读取的间隔为 {n} 步。按回车或选「应用」，看到「已保存」后再离开。按 Esc 撤销输入。',
      verifyPolicy: '重新读取设置', policyChanged: '设置已变动。请核对当前设置，再决定是否修改。', policyApplied: '当前设置已与所选值一致。',
      positive: '请输入正整数。间隔未更改，仍为 {n} 步。', saving: '正在保存…', saved: '已保存', loading: '正在读取…', retry: '重试',
      privacy: '咨询时会将当前可见的对话和工具结果作为审阅材料发送给所选提供方，并单独消耗顾问模型用量。',
      disabledHint: '顾问已关闭，不会发起咨询；已选模型和审阅设置都会保留。',
      defaultTitle: '新会话默认顾问', defaultHelp: '只影响此后新建的会话，当前会话和其他已有会话不变。',
      sessionTitle: '本会话顾问', sessionHelp: '只对这个会话生效，不会改变主模型或新会话默认值。',
      current: '当前选择', none: '无', choose: '选择模型', model: '顾问模型', effort: '推理等级', autoEffort: '使用提供方默认等级',
      flyPickHint: '选定即保存。咨询会将可见对话和工具结果发送给所选提供方，单独计入顾问用量。', flyEffortHint: '选择等级即保存。咨询材料会发送给所选提供方，单独计入顾问用量。',
      flyBack: '返回模型列表', flyParent: '返回模型菜单', flyChanged: '顾问已在别处更改。请重新读取后再选择。',
      recordedWindow: '本次审阅窗口（token）', recordedOutputLimit: '本次请求的输出上限（token）', notRecorded: '未记录',
      noModels: '当前没有可选模型。请先在 DSH 的模型提供方设置中配置模型。', incomplete: '部分已注册路线未能读取：{names}。',
      unavailable: '已保存（目前不可用）', missing: '所选模型或推理等级已不在目录中。请改选，或选「无」。',
      close: '关闭', save: '保存选择', reload: '刷新目录', history: '审阅记录', count: '审阅记录 · {n} 次',
      running: '正在咨询顾问', passed: '通过', needs_work: '需要处理', error: '请求错误', timeout: '超时',
      outputCapped: '输出达到上限', incompleteReview: '审阅未完成：{result}',
      cancelled: '已取消', unresolved: '仍有未解决意见', 'why.manual': '主模型按需咨询', 'why.periodic': '达到审阅间隔',
      'why.final': '候选答复终审', 'why.periodic+final': '周期与终审合并', position: '第 {turn} 轮 · 第 {step} 步',
      provider: '提供方 / 模型', trigger: '触发原因', opinion: '审阅意见', elapsed: '耗时', usage: '顾问用量（token）',
      inputTokens: '输入（不含缓存）', outputTokens: '输出', totalTokens: '总计', reasoningTokens: '推理', cacheReadTokens: '缓存读取', cacheWriteTokens: '缓存写入',
      allSessions: '全部会话', thisSession: '本会话', reviewCount: '审阅次数', totalUsage: '总用量', inputUsage: '输入', outputUsage: '输出',
      refreshUsage: '刷新用量', usageError: '无法读取顾问用量。{reason}', knownUsage: '已知 {n}', missingUsage: '{n} 次未报告{field}',
      noteSeparator: '；', scopeNote: '{scope}：{notes}', sessionHistory: '本会话审阅明细',
      unknown: '未知', pending: '等待顾问返回', nonote: '没有返回意见', ms: '{n} 毫秒', prev: '上一页', next: '下一页',
      page: '第 {page} / {pages} 页', empty: '此会话还没有顾问审阅。', sessionId: '会话：{id}',
      stateError: '无法读取顾问状态。{reason}', catalogError: '无法读取顾问模型目录。{reason}', historyError: '无法读取审阅记录。{reason}', writeError: '未能确认保存结果。{reason}',
      httpReason: 'HTTP {status}：{reason}', signIn: '请从 DSH 重新打开已登录的页面后重试。', forbidden: '当前页面没有访问权限。请使用 DSH 所有者页面。',
      routeMissing: '顾问接口不可用。请确认插件已启用且版本与 DSH 匹配，再重试。', httpFailure: '请求未完成，请稍后重试。',
      offline: '页面已离线，请在恢复连接后重试。', networkFailure: '无法连接 DSH，请检查页面与宿主的连接后重试。', unknownFailure: '请重试；若仍失败，请检查顾问插件状态。',
      conflict: '该设置已在别处更改。请重新打开并确认新值。', invalidArgs: '参数无效；请检查输入并重试。',
      missingModel: '此顾问模型已不在可用目录中。请刷新目录后重选。', badEffort: '该模型不支持所选推理等级。',
      noEditor: '本宿主未提供可写的配置编辑器；设置未更改。', overridden: '有效设置与所选值不符，可能被更高配置层覆盖；请重新读取。',
      ordinaryOnly: '该入口只支持已存在的普通会话。', stopped: '顾问插件已停止。',
      notReviewed: '最近审阅（{position}）未完成：{result}', finished: '最近审阅（{position}）：{result}',
    };
    const en = {
      title: 'Advisor', beta: 'Beta', enabled: 'Enable advisor', intro: 'Let a second model review the main model’s work. Choose a stronger model as your advisor if possible.',
      pickerPath: 'Once enabled, open “Advisor for this session” in the composer’s model menu to choose a model and reasoning level.', mode: 'Advisor review mode',
      manual: 'Called by the main model', periodic: 'Periodic reviews', modeInfo: 'About advisor review modes',
      modeHint: 'Choose when the advisor reviews the main model’s work.', manualHelp: 'The main model decides when to consult the advisor. There is no fixed interval.',
      periodicHelp: 'The plugin schedules reviews instead of the main model calling the advisor. It checks at the chosen interval and before replying. If both are due, it checks once. The main model can address omissions in the same turn.',
      stepTitle: 'What counts as a step?', stepHelp: 'Each completed main-model response counts as one step, including responses that call tools. Several tool calls in one response still count as one. A new user message resets the count.',
      costHelp: 'The main model waits for an answer. Material from the visible conversation and tool results is sized for the advisor, sent to the selected provider, and counts toward advisor model usage.',
      interval: 'Review interval', steps: 'steps', apply: 'Apply', intervalHint: 'Review every {n} steps. Shorter intervals can mean more reviews, more waiting and more advisor usage.', intervalDraft: 'The last read showed {n} steps. Press Enter or choose Apply and wait for “Saved” before leaving. Esc discards this edit.',
      verifyPolicy: 'Reload settings', policyChanged: 'These settings changed. Check the current values before editing again.', policyApplied: 'The current settings already match your selection.',
      positive: 'Enter a positive integer. The interval is still {n} steps.', saving: 'Saving…', saved: 'Saved', loading: 'Loading…', retry: 'Retry',
      privacy: 'Review material from the visible conversation and tool results goes to the selected provider and counts toward advisor model usage.',
      disabledHint: 'The advisor is off. No consultations will run; your model and review settings are kept.',
      defaultTitle: 'Default advisor for new sessions', defaultHelp: 'Only sessions created after this change use it. This and other existing sessions stay unchanged.',
      sessionTitle: 'Advisor for this session', sessionHelp: 'Changes only this session, never the main model or new-session default.',
      current: 'Current selection', none: 'None', choose: 'Choose model', model: 'Advisor model', effort: 'Reasoning level', autoEffort: 'Provider default',
      flyPickHint: 'The final choice saves. Reviews send visible conversation and tool results to the chosen provider and count toward advisor usage.', flyEffortHint: 'Choosing a level saves it. Reviews send material to the chosen provider and count toward advisor usage.',
      flyBack: 'Back to models', flyParent: 'Back to model menu', flyChanged: 'The advisor changed elsewhere. Reload it before choosing again.',
      recordedWindow: 'Review window used (tokens)', recordedOutputLimit: 'Requested output limit (tokens)', notRecorded: 'Not recorded',
      noModels: 'No selectable models. Configure a model in DSH’s provider settings first.', incomplete: 'Some registered routes could not be read: {names}.',
      unavailable: 'Saved (currently unavailable)', missing: 'The selected model or reasoning level is no longer available. Choose another or select None.',
      close: 'Close', save: 'Save selection', reload: 'Refresh catalog', history: 'Review history', count: 'Review history · {n}',
      running: 'Consulting advisor', passed: 'Passed', needs_work: 'Needs work', error: 'Request failed', timeout: 'Timed out',
      outputCapped: 'Output limit reached', incompleteReview: 'Review incomplete: {result}',
      cancelled: 'Cancelled', unresolved: 'Unresolved feedback', 'why.manual': 'Main model requested advice', 'why.periodic': 'Review interval reached',
      'why.final': 'Final candidate review', 'why.periodic+final': 'Combined periodic and final review', position: 'Turn {turn} · Step {step}',
      provider: 'Provider / model', trigger: 'Trigger', opinion: 'Feedback', elapsed: 'Elapsed', usage: 'Advisor usage (tokens)',
      inputTokens: 'Input (excl. cache)', outputTokens: 'Output', totalTokens: 'Total', reasoningTokens: 'Reasoning', cacheReadTokens: 'Cache read', cacheWriteTokens: 'Cache write',
      allSessions: 'All sessions', thisSession: 'This session', reviewCount: 'Reviews', totalUsage: 'Total usage', inputUsage: 'input', outputUsage: 'output',
      refreshUsage: 'Refresh usage', usageError: 'Could not read advisor usage. {reason}', knownUsage: '{n} known', missingUsage: '{field} unreported: {n}',
      noteSeparator: '; ', scopeNote: '{scope}: {notes}', sessionHistory: 'Reviews in this session',
      unknown: 'Unknown', pending: 'Waiting for the advisor', nonote: 'No feedback returned', ms: '{n} ms', prev: 'Previous', next: 'Next',
      page: 'Page {page} of {pages}', empty: 'No reviews yet for this session.', sessionId: 'Session: {id}',
      stateError: 'Could not read advisor state. {reason}', catalogError: 'Could not read the advisor model catalog. {reason}', historyError: 'Could not read review history. {reason}', writeError: 'Could not confirm the save. {reason}',
      httpReason: 'HTTP {status}: {reason}', signIn: 'Reopen the signed-in page from DSH and retry.', forbidden: 'This page does not have access. Use the DSH owner page.',
      routeMissing: 'The advisor endpoint is unavailable. Check that the plugin is enabled and compatible with DSH, then retry.', httpFailure: 'The request did not complete. Retry shortly.',
      offline: 'The page is offline. Retry once reconnected.', networkFailure: 'Could not reach DSH. Check the connection to the host and retry.', unknownFailure: 'Retry. If this continues, check the advisor plugin status.',
      conflict: 'This setting changed elsewhere. Reopen it and confirm the new value.', invalidArgs: 'Invalid input. Check the values and retry.',
      missingModel: 'This model is no longer available. Refresh the catalog and choose again.', badEffort: 'The model does not support this reasoning level.',
      noEditor: 'This host has no writable configuration editor; the settings were not changed.', overridden: 'The effective setting differs from the selected one. Reopen it to check for an override.',
      ordinaryOnly: 'This entry is only available for existing ordinary sessions.', stopped: 'The advisor plugin has stopped.',
      notReviewed: 'Last review ({position}) not completed: {result}', finished: 'Last review ({position}): {result}',
    };
    // 连接可能抛出带正文、地址或关联 ID 的异常。界面只保留已知原因与三位状态码。
    class RpcIssue extends Error {
      constructor(key, status) { super(key); this.status = status; }
    }
    const knownHostReasons = new Map(['conflict', 'invalidArgs', 'missingModel', 'badEffort', 'noEditor', 'overridden', 'ordinaryOnly', 'stopped'].map(key => [zh[key], key]));
    function hostIssue(error) {
      if (error?.code === 'advisor/forbidden') return new RpcIssue('forbidden');
      if (error?.code === 'advisor/cancelled') return new RpcIssue('cancelled');
      return new RpcIssue(error?.code === 'advisor/failed' && knownHostReasons.get(error.message) || 'unknownFailure');
    }
    function transportIssue(method, error, online) {
      // 本版 createWebConnectionRpc 的非成功状态固定使用此格式；不从任意正文、URL 或堆栈猜状态。
      const m = typeof error?.message === 'string' && /^transport failure for \/dsh-advisor\/(state|catalog|history|usageSummary|configure|select): HTTP ([45]\d\d)$/.exec(error.message);
      if (m && m[1] === method) {
        const n = Number(m[2]);
        return new RpcIssue(n === 401 ? 'signIn' : n === 403 ? 'forbidden' : n === 404 || n === 405 ? 'routeMissing' : 'httpFailure', n);
      }
      if (online === false) return new RpcIssue('offline');
      if (error?.name === 'NetworkError' || ['Failed to fetch', 'fetch failed', 'Load failed', 'NetworkError when attempting to fetch resource.'].includes(error?.message)) return new RpcIssue('networkFailure');
      return new RpcIssue('unknownFailure');
    }
    function issueText(t, operation, issue) {
      const safe = issue instanceof RpcIssue ? issue : new RpcIssue('unknownFailure');
      const reason = t(safe.message);
      return t(operation, { reason: safe.status ? t('httpReason', { status: safe.status, reason }) : reason });
    }
    function canEdit(feed, busy) { return !!feed.s && !feed.error && !busy; }
    function canEditChoice(feed, busy, draft, catalog) { return canEdit(feed, busy) && draft !== undefined && Array.isArray(catalog); }
    function showSessionAdvisor(feed) { return !feed.error && (feed.s ?? feed.lastConfirmed)?.policy?.enabled === true; }
    // 保存、比较均从用户见到的首次快照取路由；不把旧偏好中的其他字段回传给 Host。
    function choiceOf(s) { return s ? { provider: s.provider, model: s.model, ...(s.reasoningEffort ? { reasoningEffort: s.reasoningEffort } : {}) } : null; }
    const periodicOn = p => !!p?.enabled && p.mode === 'periodic';
    const samePolicy = (a, b) => a.enabled === b.enabled && a.mode === b.mode && a.interval === b.interval;
    function planPolicy(p, change, draft) {
      const expected = draft?.base ?? p;
      if (!samePolicy(expected, p)) return { issue: 'conflict' };
      let interval = p.interval, invalid = false;
      if (draft && periodicOn(p)) {
        const n = Number(draft.text);
        if (/^\d+$/.test(draft.text) && Number.isSafeInteger(n) && n >= 1) interval = n;
        else invalid = true;
      }
      // 输入无效只撤销间隔草稿，绝不把「关闭顾问」或切回按需堵住。
      const value = { ...p, ...change, interval };
      return { expected, value, changed: !samePolicy(p, value), invalid };
    }
    function reconcilePolicy(p, attempt) {
      if (samePolicy(p, attempt.value)) return 'applied';
      return samePolicy(p, attempt.expected) ? 'retry' : 'conflict';
    }
    const reviewStatuses = new Set(['running', 'passed', 'needs_work', 'error', 'cancelled', 'timeout', 'unresolved']);
    function reviewStatus(r, t, latest = false) {
      const status = reviewStatuses.has(r.status) ? r.status : 'unknown';
      const capped = status === 'error' && r.code === 'MAX_TOKENS';
      const result = t(capped ? 'outputCapped' : status);
      if (!latest) return capped ? t('incompleteReview', { result }) : result;
      return status === 'running' ? result : t(['cancelled', 'timeout', 'error'].includes(status) ? 'notReviewed' : 'finished', { result, position: t('position', r) });
    }
    function hasOutputLimit(r) { return Number.isSafeInteger(r.outputLimit) && r.outputLimit > 0; }
    function showHistoryEntry(s) { return !!s && (s.total > 0 || s.policy?.enabled === true); }
    const usageColumns = [['totalTokens','totalUsage','totalUsage'], ['inputTokens','inputTokens','inputUsage'], ['outputTokens','outputTokens','outputUsage']];
    const compactTokens = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 });
    function validUsageRow(row) {
      const count = n => Number.isSafeInteger(n) && n >= 0;
      return count(row?.count) && usageColumns.every(([key]) => {
        const cell = row[key];
        return count(cell?.sum) && count(cell.reported) && cell.reported <= row.count && (cell.reported > 0 || cell.sum === 0);
      });
    }
    function usageCell({ sum, reported }, count, t) {
      if (!reported) return { text: '—', exact: null };
      const format = n => reported < count ? t('knownUsage', { n }) : n;
      return { text: format(compactTokens.format(sum)), exact: format(String(sum)) };
    }
    function missingUsageNote(row, t) {
      return usageColumns.flatMap(([key, , label]) => {
        const n = row.count - row[key].reported;
        return n > 0 ? [t('missingUsage', { n, field: t(label) })] : [];
      }).join(t('noteSeparator'));
    }
    async function readUsageOnce(read, id, signal, publish) {
      try {
        const value = await read('usageSummary', { sessionId: id }, signal);
        if (signal.aborted) return;
        if (!validUsageRow(value?.all) || !validUsageRow(value?.session)) throw new RpcIssue('unknownFailure');
        publish({ value });
      } catch (issue) { if (!signal.aborted) publish({ issue: issue instanceof RpcIssue ? issue : new RpcIssue('unknownFailure') }); }
    }
    async function watchState(read, id, signal, publish) {
      const scope = id == null ? {} : { sessionId: id }; let s = null;
      try {
        while (!signal.aborted) {
          const start = performance.now();
          const next = await read('state', s ? { ...scope, after: s.revision } : scope, signal);
          if (signal.aborted) return;
          if (!next?.policy || !Object.hasOwn(next, 'selection') || typeof next.revision !== 'string' || !next.revision) throw new RpcIssue('unknownFailure');
          if (next.revision !== s?.revision) { s = next; publish({ s, issue: null }); }
          else if (performance.now() - start < 500) {
            // 正常同版本回复是约 20 秒的长读心跳。旧接口若立刻回同版本，不要空转。
            await new Promise(resolve => {
              function done() { clearTimeout(timer); signal.removeEventListener('abort', done); resolve(); }
              const timer = setTimeout(done, 500); signal.addEventListener('abort', done, { once: true });
            });
          }
        }
      } catch (issue) { if (!signal.aborted) publish({ s, issue: issue instanceof RpcIssue ? issue : new RpcIssue('unknownFailure') }); }
    }
    // 明确点选后的写入属于会话，不属于随时可关的菜单；同一会话同时只允许一次。
    function menuTransactions(life) {
      const pending = new Set(), listeners = new Set(), notify = () => { for (const fn of listeners) fn(); };
      return {
        busy: id => pending.has(id), subscribe: fn => { listeners.add(fn); return () => listeners.delete(fn); },
        async run(id, task, done, fail) {
          if (life.aborted || pending.has(id)) return;
          pending.add(id); notify();
          try { await task(life); if (!life.aborted) done(); }
          catch (e) { if (!life.aborted) fail(e); }
          finally { pending.delete(id); notify(); }
        },
      };
    }
    // 只量顾问自己的行。右侧能容纳紧凑列表时仍向右开；极窄屏就贴着同一行上下展开。
    function flyPlacement(row, view, height) {
      const inset = 8, gap = 8, room = Math.max(1, view.width - 2 * inset);
      const min = Math.min(180, room), ideal = Math.min(264, room);
      const l = view.x + inset, r = view.x + view.width - inset;
      const t = view.y + inset, b = view.y + view.height - inset;
      const right = r - row.right - gap, left = row.left - gap - l;
      const side = right >= min ? 'right' : left >= min ? 'left' : 'stack';
      const width = side === 'stack' ? ideal : Math.min(ideal, side === 'right' ? right : left);
      const clamp = (v, lo, hi) => Math.max(lo, Math.min(v, hi));
      const x = side === 'right' ? row.right + gap : side === 'left' ? row.left - gap - width : clamp(row.left - 4, l, r - width);
      const y = side !== 'stack' ? row.top - 4 : b - row.bottom >= height ? row.bottom + 2 : row.top - height - 2;
      return { side, width, x, y: clamp(y, t, b - height) };
    }
    const css = `
      .dadv {font:inherit;font-size:14px;line-height:1.5;color:var(--dsw-alias-label-primary);min-width:0}
      .dadv * {box-sizing:border-box}.dadv p,.dadv h2,.dadv h3,.dadv dl {margin:0}
      .dadv .group {display:grid;gap:8px;padding:14px 0;border-bottom:1px solid var(--dsw-alias-border-l2)}
      .dadv .group:last-child {border-bottom:0}.dadv h2 {font-size:17px}.dadv h3 {font-size:14px}
      .dadv .row {display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}
      .dadv .muted {color:var(--dsw-alias-label-secondary);font-size:13px}.dadv .error {color:var(--dsw-alias-state-error-primary)}
      .dadv .notice {border-inline-start:2px solid var(--dsw-alias-border-selected);padding-inline-start:10px}
      .dadv button,.dadv input,.dadv select,.dadv-trigger {font:inherit;color:inherit}
      .dadv button,.dadv select,.dadv input:not([type=checkbox]),.dadv-trigger {border:1px solid var(--dsw-alias-border-l4);border-radius:7px;background:var(--dsw-alias-bg-module-platform);padding:5px 10px;max-width:100%}
      .dadv button,.dadv-trigger {cursor:pointer}.dadv button:disabled,.dadv-trigger:disabled {cursor:default;color:var(--dsw-alias-label-tertiary)}
      .dadv button:not(:disabled):hover,.dadv-trigger:not(:disabled):hover {background:var(--dsw-alias-interactive-bg-hover)}
      .dadv :focus-visible,.dadv-trigger:focus-visible {outline:2px solid var(--dsw-alias-label-primary);outline-offset:2px}
      .dadv label {display:grid;gap:4px}.dadv .pref-block {padding:16px 0;border-bottom:1px solid var(--dsw-alias-border-l2)}
      .dadv .pref-block:last-child {border-bottom:0}.dadv .pref-row {display:flex;align-items:center;justify-content:space-between;gap:8px 24px;flex-wrap:wrap}
      .dadv .pref-title {display:inline-flex;align-items:center;gap:7px;font-size:14px;line-height:20px;font-weight:500}.dadv .beta {font-size:11px;line-height:16px;padding:0 5px;border:1px solid var(--dsw-alias-border-l4);border-radius:5px;color:var(--dsw-alias-label-secondary)}
      .dadv .pref-hint {margin-top:4px;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}.dadv .choice-summary {overflow-wrap:anywhere;min-width:0}
      .dadv .switch-hit {display:flex;min-width:44px;min-height:32px;align-items:center;justify-content:flex-end}.dadv input.toggle {appearance:none;box-sizing:border-box;margin:0;padding:2px;width:36px;height:21px;border:1px solid var(--dsw-alias-border-l4);border-radius:20px;background:var(--dsw-alias-bg-module-platform);cursor:pointer}
      .dadv input.toggle::before {content:'';display:block;width:15px;height:15px;border-radius:50%;background:var(--dsw-alias-label-secondary)}.dadv input.toggle:checked {background:var(--dsw-alias-brand-primary,var(--dsw-alias-label-primary));border-color:var(--dsw-alias-brand-primary,var(--dsw-alias-label-primary))}
      .dadv input.toggle:checked::before {margin-inline-start:auto;background:var(--dsw-alias-bg-module-platform)}.dadv input.toggle:disabled {opacity:.6;cursor:default}
      .dadv .mode-block {position:relative}.dadv .info-wrap {display:inline-flex}.dadv button.info {display:inline-grid;place-items:center;width:28px;height:30px;padding:0;border:0;background:transparent;color:var(--dsw-alias-label-secondary)}
      .dadv .info-mark {width:16px;height:16px;border:1px solid currentColor;border-radius:50%;font-size:11px;font-weight:600;line-height:14px}
      .dadv .explanation {position:absolute;inset-inline-start:0;inset-block-start:calc(100% - 4px);width:min(100%,25rem);max-height:48dvh;overflow:auto;z-index:3;padding:14px;display:grid;gap:8px;border-radius:8px;border:1px solid var(--dsw-alias-border-l4);background:var(--dsw-alias-bg-module-platform);font-weight:400;font-size:13px;line-height:1.5}
      .dadv .explanation[hidden] {display:none}.dadv .unit-field {display:inline-flex;align-items:center;gap:6px}.dadv .unit-field input[type=number] {width:6.5em;text-align:end;font-variant-numeric:tabular-nums}.dadv .saved-note:empty {display:none}
      @media(forced-colors:active) {.dadv input.toggle {appearance:auto}.dadv input.toggle::before {display:none}}
      .dadv .actions {display:flex;align-items:center;justify-content:flex-end;flex-wrap:wrap;gap:8px;margin-top:10px}
      .dadv-menu-seat {min-width:0;flex-shrink:0}
      .dadv-menu,.dadv-fly-item {box-sizing:border-box;display:flex;align-items:center;gap:6px;width:100%;margin:0;border:0;border-radius:var(--dsw-radius-md,6px);background:transparent;color:var(--dsw-alias-label-primary);font-family:inherit;font-weight:400;font-size:13px;line-height:20px;text-align:start;cursor:pointer}
      .dadv-menu {height:34px;padding:0 8px}.dadv-menu-label {flex:0 0 auto;white-space:nowrap}.dadv-menu-value {flex:1 1 0;min-width:0;max-width:12em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:end;color:var(--dsw-alias-label-tertiary,var(--dsw-alias-label-secondary));margin-inline-start:auto}
      .dadv-menu-arrow {flex:none;width:12px;height:12px;margin-inline-start:auto;color:var(--dsw-alias-menu-icon,var(--dsw-alias-label-secondary))}
      .dadv-menu[aria-expanded=true],.dadv-menu:focus-visible,.dadv-fly-item:focus-visible {background:var(--dsw-alias-interactive-bg-hover,var(--dsw-alias-bg-layer-2));outline:none}
      @media(hover:hover) {.dadv-menu:not(:disabled):hover,.dadv-fly-item:not(:disabled):hover {background:var(--dsw-alias-interactive-bg-hover,var(--dsw-alias-bg-layer-2))}}
      .dadv-menu:disabled,.dadv-fly-item:disabled {cursor:default;color:var(--dsw-alias-label-secondary)}
      .dadv-fly:popover-open {display:block}.dadv-fly {box-sizing:border-box;position:fixed;inset:auto;width:264px;max-width:calc(100vw - 16px);height:fit-content;max-height:min(360px,calc(100dvh - 24px));overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;padding:4px;margin:0;border:0;border-radius:var(--dsw-radius-xl,12px);background:var(--dsw-alias-bg-menu,var(--dsw-alias-bg-overlay,var(--dsw-alias-bg-module-platform)));color:var(--dsw-alias-label-primary);--dsw-elevation-stroke-color:var(--dsw-alias-border-l1);box-shadow:var(--dsw-elevation-prominent,0 0 0 1px var(--dsw-alias-border-l1));font:inherit;font-weight:400;font-size:13px;line-height:20px;outline:none}
      .dadv-fly-item {min-height:32px;padding:4px 8px}.dadv-fly-label {flex:1;min-width:0;text-overflow:ellipsis;overflow:hidden;white-space:nowrap}.dadv-fly-rail {margin-inline-start:auto;display:inline-flex;gap:6px;align-items:center;flex:none}.dadv-fly-mark {flex:none;color:var(--dsw-alias-label-primary)}.dadv-fly-value {color:var(--dsw-alias-label-secondary)}
      .dadv-fly-title,.dadv-fly-caption,.dadv-fly-error {overflow-wrap:anywhere;margin:0;padding:5px 8px;font-size:12px;line-height:17px;color:var(--dsw-alias-label-secondary)}.dadv-fly-title {font-weight:500}.dadv-fly-error {color:var(--dsw-alias-state-error-primary)}
      .dadv-fly-return {display:none}.dadv-fly[data-side=stack] .dadv-fly-return {display:flex}.dadv-fly-return .dadv-menu-arrow {margin-inline-start:0;transform:rotate(180deg)}
      @media(forced-colors:active){.dadv-fly {border:1px solid CanvasText}.dadv-menu:focus-visible,.dadv-fly-item:focus-visible {outline:1px solid Highlight;outline-offset:-2px}}
      .dadv-trigger {font-size:12px;line-height:1.5}.dadv-dock {display:flex;align-items:center;justify-content:flex-end;flex-wrap:wrap;gap:3px 8px;font-size:12px;margin:2px 0;min-width:0}.dadv-dock [role=status] {color:var(--dsw-alias-label-primary)}
      dialog.dadv {pointer-events:auto;width:min(480px,calc(100vw - 32px));max-height:min(78vh,680px);overflow:auto;margin:auto;padding:20px;background:var(--dsw-alias-bg-module-platform);border:1px solid var(--dsw-alias-border-l4);border-radius:12px}
      .dadv .usage-box {container-type:inline-size;min-width:0;padding:10px 0;margin-bottom:12px;border-bottom:1px solid var(--dsw-alias-border-l2)}
      .dadv .usage-table {width:100%;border-collapse:collapse;font-size:13px;line-height:1.45;font-variant-numeric:tabular-nums}
      .dadv .usage-table th,.dadv .usage-table td {padding:5px 4px;text-align:end;overflow-wrap:anywhere;color:var(--dsw-alias-label-secondary)}
      .dadv .usage-table th:first-child {text-align:start;padding-inline-start:0}.dadv .usage-table th {font-weight:500}
      .dadv .usage-table th[scope=row],.dadv .usage-table .usage-total {color:var(--dsw-alias-label-primary)}.dadv .usage-table .usage-total {font-weight:600}
      .dadv .usage-table thead {border-bottom:1px solid var(--dsw-alias-border-l2)}.dadv .usage-meta {display:flex;align-items:flex-start;justify-content:space-between;gap:4px 10px;flex-wrap:wrap;margin-top:5px}
      .dadv .usage-meta button {margin-inline-start:auto;padding:2px 8px;font-size:12px}.dadv .usage-notes,.dadv .history-id {overflow-wrap:anywhere}.dadv .usage-narrow {display:none}
      .dadv .usage-exact {position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
      @container (max-width:360px) {
        .dadv .usage-table thead {position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
        .dadv .usage-table,.dadv .usage-table tbody {display:block}.dadv .usage-table tbody tr {padding:5px 0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 12px}
        .dadv .usage-table tbody tr+tr {border-top:1px solid var(--dsw-alias-border-l2)}.dadv .usage-table tbody th {grid-column:1/-1}
        .dadv .usage-table td,.dadv .usage-table th {padding:0;text-align:start}.dadv .usage-narrow {display:block;font-size:12px;font-weight:400;color:var(--dsw-alias-label-secondary)}
        .dadv .usage-compact {display:none}.dadv .usage-exact {position:static;clip-path:none;white-space:normal;width:auto;height:auto}
      }
      .dadv details {border-bottom:1px solid var(--dsw-alias-border-l2);padding:9px 0;overflow-wrap:anywhere}.dadv summary {cursor:pointer;font-weight:500}
      .dadv dl {display:grid;grid-template-columns:auto 1fr;gap:3px 10px;margin:8px 0}.dadv dt {color:var(--dsw-alias-label-secondary)}.dadv dd {margin:0;overflow-wrap:anywhere}.dadv .opinion {white-space:pre-wrap;overflow-wrap:anywhere;margin-top:4px}
    `;
    const Styles = () => h('style', null, css);
    const button = (text, props) => h('button', { type: 'button', ...props }, text);
    const note = text => h('p', { className: 'muted notice' }, text);
    const problem = text => text && h('p', { role: 'alert', className: 'error' }, text);
    const describe = (s, t) => s ? `${s.provider} / ${s.model}` : t('none');
    const keyOf = s => s ? JSON.stringify([s.provider, s.model]) : '';
    return { inject: ['slots', 'locale', 'connection', 'sessions'], apply(ctx) {
      ctx.effect(() => ctx.locale.register(ns, { zh, en }));
      const translate = ctx.locale.bind(ns);
      const lifetime = new AbortController(), menuWrites = menuTransactions(lifetime.signal);
      ctx.effect(() => () => { lifetime.abort(); });
      const useMenuBusy = id => R.useSyncExternalStore(menuWrites.subscribe, () => menuWrites.busy(id));
      function requestScope() {
        const own = new AbortController();
        return { signal: AbortSignal.any([own.signal, lifetime.signal]), abort: () => own.abort() };
      }
      async function rpc(method, value, signal) {
        let result;
        try { result = await ctx.connection.rpc.call('/dsh-advisor', method, value, signal); }
        catch (e) { throw transportIssue(method, e, globalThis.navigator?.onLine); }
        if (!result?.ok) throw hostIssue(result?.error);
        return result.value;
      }
      // 服务端按域唤醒挂起读取；重试或切换会话即丢弃上一代的可写状态。
      function useFeed(id, t) {
        const [snap, set] = R.useState(null), [ticket, retry] = R.useReducer(n => n + 1, 0);
        R.useEffect(() => {
          const ac = requestScope();
          void watchState(rpc, id, ac.signal, next => set({ id, ticket, ...next }));
          return ac.abort;
        }, [id, ticket]);
        const scoped = snap?.id === id ? snap : null;
        const current = scoped?.ticket === ticket ? scoped : null;
        // 主动重读期间保留已确认开启的入口，但不把旧快照当成可写状态。
        return { s: current?.s ?? null, lastConfirmed: scoped && !scoped.issue ? scoped.s : null,
          error: current?.issue ? issueText(t, 'stateError', current.issue) : '', retry };
      }
      function useWrite() {
        const pending = R.useRef(null), [busy, setBusy] = R.useState(false);
        R.useEffect(() => () => pending.current?.abort(), []);
        async function run(task, done, fail) {
          if (pending.current || lifetime.signal.aborted) return;
          const ac = requestScope(); pending.current = ac; setBusy(true);
          try { await task(ac.signal); if (!ac.signal.aborted) done(); }
          catch (e) { if (!ac.signal.aborted) fail(e); }
          finally { pending.current = null; if (!ac.signal.aborted) setBusy(false); }
        }
        return { busy, run };
      }
      const waiting = (feed, t, testId) => feed.error ? h('div', { className: 'dadv', 'data-testid': testId }, problem(feed.error), button(t('retry'), { onClick: feed.retry })) : h('p', { role: 'status', className: 'muted', 'data-testid': testId }, t('loading'));
      let open = null; const subscribers = new Set();
      const subscribe = fn => { subscribers.add(fn); return () => subscribers.delete(fn); };
      const publish = view => { open = view; for (const f of subscribers) f(); };
      const openPicker = id => publish({ kind: 'choose', id });
      function ModeHelp({ t }) {
        const [open, setOpen] = R.useState(false), id = R.useId(), root = R.useRef(null), trigger = R.useRef(null);
        R.useEffect(() => {
          if (!open) return;
          const node = root.current, doc = node.ownerDocument, win = doc.defaultView;
          const outside = e => { if (!node.contains(e.target)) setOpen(false); };
          const escape = e => {
            if (e.key !== 'Escape' || !node.contains(e.target)) return;
            e.preventDefault(); e.stopPropagation(); setOpen(false); trigger.current?.focus();
          };
          // 先收起当前说明，别把背后的原生设置弹窗一起关掉。监听只属于打开的说明。
          doc.addEventListener('pointerdown', outside, true); win.addEventListener('keydown', escape, true);
          return () => { doc.removeEventListener('pointerdown', outside, true); win.removeEventListener('keydown', escape, true); };
        }, [open]);
        return h('div', { className: 'info-wrap', ref: root, onBlur: e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); } },
          button(h('span', { className: 'info-mark', 'aria-hidden': true }, 'i'), { className: 'info', ref: trigger, 'data-testid': 'dsh-advisor-mode-help', 'aria-label': t('modeInfo'), 'aria-expanded': open, 'aria-controls': id, onClick: () => setOpen(v => !v) }),
          h('aside', { id, className: 'explanation', hidden: !open, tabIndex: 0, 'aria-label': t('modeInfo'), 'data-testid': 'dsh-advisor-mode-explanation' },
            h('p', null, h('strong', null, t('manual')), h('br'), t('manualHelp')), h('p', null, h('strong', null, t('periodic')), h('br'), t('periodicHelp')),
            h('p', null, h('strong', null, t('stepTitle')), h('br'), t('stepHelp')), h('p', { className: 'muted' }, t('costHelp'))));
      }
      function Settings({ t }) {
        const f = useFeed(null, t), p = f.s?.policy;
        const [draft, setDraft] = R.useState(null), [attempt, setAttempt] = R.useState(null), [verify, setVerify] = R.useState(false);
        const [msg, status] = R.useState(''), [err, fail] = R.useState('');
        const write = useWrite(), locked = !canEdit(f, write.busy), periodic = periodicOn(p);
        const modeId = R.useId(), modeHintId = R.useId(), intervalId = R.useId(), hintId = R.useId(), privacyId = R.useId();
        R.useEffect(() => { if (p && !periodic) setDraft(null); }, [p, periodic]);
        function conflict() {
          setDraft(null); setAttempt(null); setVerify(false); status(''); fail(t('policyChanged')); f.retry();
        }
        function submit(plan) {
          setAttempt(null); setVerify(false); status(''); fail('');
          const warning = plan.invalid ? t('positive', { n: plan.expected.interval }) : '';
          return write.run(signal => rpc('configure', { expected: plan.expected, value: plan.value }, signal),
            () => { setDraft(null); status(t('saved')); fail(warning); }, e => {
              if (e instanceof RpcIssue && e.message === 'conflict') { conflict(); return; }
              // 传输失败可能发生在 Host 已经保存之后。保留输入和原 CAS，先读回确认，不自动重放。
              setAttempt(plan); fail(issueText(t, 'writeError', e));
            });
        }
        function save(change) {
          if (locked) return;
          const plan = planPolicy(p, change, draft);
          if (plan.issue) { conflict(); return; }
          if (attempt && !verify && samePolicy(plan.value, attempt.value)) { retryWrite(); return; }
          if (!plan.changed) {
            setDraft(null); setAttempt(null); setVerify(false); status(''); fail(plan.invalid ? t('positive', { n: p.interval }) : ''); return;
          }
          if (plan.invalid) setDraft(null);
          return submit(plan);
        }
        R.useEffect(() => {
          if (!attempt || !verify || !p || f.error) return;
          const current = reconcilePolicy(p, attempt);
          if (current === 'applied') {
            setAttempt(null); setVerify(false); setDraft(null); fail(''); status(t('policyApplied')); return;
          }
          if (current === 'conflict') { setAttempt(null); setVerify(false); setDraft(null); fail(t('policyChanged')); }
        }, [attempt, verify, p, f.error, t]);
        function retryWrite() {
          if (locked || !attempt) return;
          if (!verify) { setVerify(true); f.retry(); return; }
          if (reconcilePolicy(p, attempt) === 'retry') return submit(attempt);
        }
        if (!p) return waiting(f, t, 'dsh-advisor-settings');
        return h('section', { className: 'dadv', 'aria-label': t('title'), 'data-testid': 'dsh-advisor-settings' }, h(Styles),
          problem(f.error), f.error && button(t('retry'), { onClick: f.retry }),
          h('div', { onBlur: e => { if (draft && !attempt && !e.currentTarget.contains(e.relatedTarget)) void save({}); } },
            h('div', { className: 'pref-block' },
              h('div', { className: 'pref-row' }, h('h2', { className: 'pref-title' }, t('title'), h('span', { className: 'beta' }, t('beta'))),
                h('label', { className: 'switch-hit' }, h('input', { className: 'toggle', type: 'checkbox', role: 'switch', 'data-testid': 'dsh-advisor-enabled', 'aria-label': t('enabled'), 'aria-describedby': privacyId, 'aria-checked': p.enabled, checked: p.enabled, disabled: locked, onChange: e => void save({ enabled: e.target.checked }) }))),
              h('p', { className: 'pref-hint' }, t('intro')), h('p', { className: 'pref-hint' }, t('pickerPath')), h('p', { id: privacyId, className: 'pref-hint' }, t('privacy')),
              !p.enabled && h('p', { className: 'pref-hint' }, t('disabledHint'))),
            p.enabled && h('div', { className: 'pref-block mode-block' }, h('div', { className: 'pref-row' },
              h('div', { className: 'pref-title' }, h('label', { htmlFor: modeId }, t('mode')), h(ModeHelp, { t })),
              h('select', { id: modeId, 'data-testid': 'dsh-advisor-mode', 'aria-describedby': modeHintId, disabled: locked, value: p.mode, onChange: e => void save({ mode: e.target.value }) },
                h('option', { value: 'manual' }, t('manual')), h('option', { value: 'periodic' }, t('periodic')))), h('p', { id: modeHintId, className: 'pref-hint' }, t('modeHint'))),
            periodic && h('div', { className: 'pref-block' }, h('div', { className: 'pref-row' },
              h('label', { htmlFor: intervalId, className: 'pref-title' }, t('interval')),
              h('div', { className: 'unit-field' }, h('input', { id: intervalId, 'data-testid': 'dsh-advisor-interval', type: 'number', inputMode: 'numeric', min: 1, step: 1, 'aria-describedby': hintId,
                value: draft?.text ?? String(p.interval), disabled: locked, onChange: e => { setDraft({ base: draft?.base ?? p, text: e.target.value }); setAttempt(null); setVerify(false); fail(''); status(''); },
                onKeyDown: e => {
                  if (!draft || e.nativeEvent?.isComposing) return;
                  if (e.key === 'Enter') { e.preventDefault(); void save({}); }
                  if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); setDraft(null); setAttempt(null); setVerify(false); fail(''); status(''); }
                } }), h('span', { className: 'muted' }, t('steps')), draft && !attempt && button(t('apply'), { disabled: locked, onClick: () => void save({}) }))),
              h('p', { id: hintId, className: 'pref-hint' }, draft ? t('intervalDraft', { n: p.interval }) : t('intervalHint', { n: p.interval })))),
          problem(err), attempt && !f.error && button(t(verify ? 'retry' : 'verifyPolicy'), { disabled: locked, onClick: retryWrite }),
          h('p', { className: 'pref-hint saved-note', role: 'status' }, write.busy ? t('saving') : !f.error && msg),
          (p.enabled || f.s.selection) && h('div', { className: 'pref-block' }, h('div', { className: 'pref-row' },
            h('h3', { className: 'pref-title' }, t('defaultTitle')), p.enabled && button(t('choose'), { disabled: locked, 'aria-haspopup': 'dialog', onClick: () => openPicker(null) })),
            h('p', { className: 'pref-hint choice-summary' }, `${t('current')}：${describe(f.s.selection, t)}`), h('p', { className: 'pref-hint' }, t('defaultHelp'))));
      }
      function Picker({ id, t, close }) {
        const f = useFeed(id, t), [draft, setDraft] = R.useState(undefined), [result, setCatalog] = R.useState(null);
        const [err, fail] = R.useState(''), [seq, reload] = R.useReducer(n => n + 1, 0);
        const base = R.useRef(undefined), write = useWrite();
        R.useEffect(() => {
          if (!f.s || base.current !== undefined) return;
          base.current = choiceOf(f.s.selection); setDraft(base.current);
        }, [f.s]);
        R.useEffect(() => {
          const ac = requestScope();
          rpc('catalog', {}, ac.signal).then(value => {
            if (!ac.signal.aborted) setCatalog(Array.isArray(value) ? { seq, value } : { seq, issue: new RpcIssue('unknownFailure') });
          }, issue => { if (!ac.signal.aborted) setCatalog({ seq, issue }); });
          return ac.abort;
        }, [seq]);
        const read = result?.seq === seq ? result : null, catalog = read?.value ?? null;
        const loadErr = read?.issue ? issueText(t, 'catalogError', read.issue) : '';
        function retryReads() { f.retry(); reload(); fail(''); }
        const locked = !canEditChoice(f, write.busy, draft, catalog);
        const groups = catalog ?? [], rows = groups.flatMap(g => g.models.map(m => ({ provider: g.id, model: m.id, entry: m })));
        const incomplete = groups.filter(g => g.incomplete), row = rows.find(r => keyOf(r) === keyOf(draft));
        const staleEffort = !!draft?.reasoningEffort && !row?.entry.efforts.some(e => e.id === draft.reasoningEffort);
        const bad = !!draft && (!row || staleEffort);
        function changeModel(key) {
          const chosen = rows.find(r => keyOf(r) === key);
          setDraft(chosen ? { provider: chosen.provider, model: chosen.model } : null); fail('');
        }
        const saveDisabled = locked || bad;
        function save() {
          if (saveDisabled) return;
          fail('');
          const value = choiceOf(draft);
          return write.run(signal => rpc('select', { ...(id == null ? {} : { sessionId: id }), expected: base.current, value }, signal), close, e => fail(issueText(t, 'writeError', e)));
        }
        return h(R.Fragment, null,
          h('div', { className: 'group' }, h('p', null, t(id == null ? 'defaultHelp' : 'sessionHelp')), id != null && h('p', { className: 'muted' }, t('sessionId', { id })), note(t('privacy')),
            f.s && !f.s.policy.enabled && h('p', { className: 'muted' }, t('disabledHint'))),
          problem(f.error), problem(loadErr), (f.error || loadErr) && button(t('retry'), { disabled: write.busy, onClick: retryReads }),
          !f.s && !f.error && waiting(f, t),
          f.s && h('div', { className: 'group' },
            h('label', null, t('model'), h('select', { 'data-testid': 'dsh-advisor-model', value: keyOf(draft), disabled: locked, onChange: e => changeModel(e.target.value) },
              h('option', { value: '' }, t('none')), draft && !row && h('option', { value: keyOf(draft), disabled: true }, `${t(catalog === null ? 'current' : 'unavailable')} · ${describe(draft, t)}`),
              groups.filter(g => g.models.length > 0).map(g => h('optgroup', { key: g.id, label: g.name }, g.models.map(m => h('option', { key: m.id, value: keyOf({ provider: g.id, model: m.id }) }, m.name)))))),
            catalog === null && !loadErr && h('p', { role: 'status' }, t('loading')), catalog !== null && !rows.length && !incomplete.length && h('p', { className: 'muted' }, t('noModels')),
            incomplete.length > 0 && h('p', { className: 'muted' }, t('incomplete', { names: incomplete.map(g => g.name).join('、') })),
            row && (row.entry.efforts.length > 0 || staleEffort) && h('label', null, t('effort'), h('select', { 'data-testid': 'dsh-advisor-effort', disabled: locked, value: draft.reasoningEffort ?? '', onChange: e => setDraft({ ...draft, reasoningEffort: e.target.value || undefined }) },
              h('option', { value: '' }, t('autoEffort')), staleEffort && h('option', { disabled: true, value: draft.reasoningEffort }, `${t('unavailable')} · ${draft.reasoningEffort}`), row.entry.efforts.map(e => h('option', { value: e.id, key: e.id }, e.name)))),
            catalog && bad && problem(t('missing')), !f.error && !loadErr && h('div', null, button(t('reload'), { disabled: write.busy || !read, onClick: reload }))),
          problem(err), h('div', { className: 'actions' }, button(t('close'), { onClick: close }), button(write.busy ? t('saving') : t('save'), { disabled: saveDisabled, onClick: save })));
      }
      function History({ id, t }) {
        return h(R.Fragment, null, h(UsageSummary, { key: id, id, t }), h('h3', null, t('sessionHistory')),
          h('p', { className: 'muted history-id' }, t('sessionId', { id })), h(SessionReviews, { key: id, id, t }));
      }
      function UsageSummary({ id, t }) {
        const [result, setResult] = R.useState(null), [seq, refresh] = R.useReducer(n => n + 1, 0);
        R.useEffect(() => {
          const ac = requestScope();
          void readUsageOnce(rpc, id, ac.signal, result => setResult({ id, seq, ...result }));
          return ac.abort;
        }, [id, seq]);
        const current = result?.id === id && result.seq === seq ? result : null;
        const value = current?.value, rows = value ? [['allSessions', value.all], ['thisSession', value.session]] : [];
        const headers = ['usage','reviewCount', ...usageColumns.map(([, label]) => label)];
        const narrow = label => h('span', { className: 'usage-narrow', 'aria-hidden': true }, t(label));
        const notes = rows.map(([label, row]) => [label, missingUsageNote(row, t)]).filter(([, text]) => text);
        return h('section', { className: 'usage-box', 'aria-label': t('usage'), 'data-testid': 'dsh-advisor-usage-summary' },
          h('h3', { className: value ? 'usage-narrow' : undefined }, t('usage')),
          current?.issue ? problem(issueText(t, 'usageError', current.issue)) : !value ? h('p', { role: 'status' }, t('loading')) :
            h('table', { className: 'usage-table', 'aria-label': t('usage') },
              h('thead', null, h('tr', null, headers.map(key => h('th', { key, scope: 'col', className: key === 'totalUsage' ? 'usage-total' : undefined }, t(key))))),
              h('tbody', null, rows.map(([label, row]) => h('tr', { key: label }, h('th', { scope: 'row' }, t(label)), h('td', null, narrow('reviewCount'), row.count),
                usageColumns.map(([key, title]) => {
                  const { text, exact } = usageCell(row[key], row.count, t);
                  return h('td', { key, className: key === 'totalTokens' ? 'usage-total' : undefined, title: exact ?? undefined }, narrow(title),
                    text === exact || !exact ? text : h(R.Fragment, null, h('span', { className: 'usage-compact', 'aria-hidden': true }, text), h('span', { className: 'usage-exact' }, exact)));
                }))))),
          h('div', { className: 'usage-meta' }, notes.length > 0 && h('div', { className: 'usage-notes muted' },
            notes.map(([label, notes]) => h('p', { key: label }, t('scopeNote', { scope: t(label), notes })))),
            button(t('refreshUsage'), { disabled: !current, onClick: refresh, 'data-testid': 'dsh-advisor-usage-refresh' })));
      }
      function SessionReviews({ id, t }) {
        const f = useFeed(id, t), [offset, go] = R.useState(0), [page, setPage] = R.useState(null), [err, fail] = R.useState(null), [seq, retry] = R.useReducer(n => n + 1, 0);
        R.useEffect(() => {
          if (!f.s || f.error) return;
          const ac = requestScope(); fail(null);
          rpc('history', { sessionId: id, offset }, ac.signal).then(data => { if (!ac.signal.aborted) setPage({ offset, ...data }); }, e => { if (!ac.signal.aborted) fail(e); });
          return ac.abort;
        }, [id, offset, f.s?.revision, !!f.error, seq]);
        if (!f.s || f.error) return waiting(f, t);
        if (err) return h('div', null, problem(issueText(t, 'historyError', err)), button(t('retry'), { onClick: retry }));
        if (!page || page.offset !== offset) return h('p', { role: 'status' }, t('loading'));
        const fields = ['inputTokens','outputTokens','totalTokens','reasoningTokens','cacheReadTokens','cacheWriteTokens'];
        function pair(name, value) { return h(R.Fragment, { key: name }, h('dt', null, t(name)), h('dd', null, value)); }
        return h(R.Fragment, null,
          !page.items.length && h('p', null, t('empty')),
          page.items.map(r => h('details', { key: r.id }, h('summary', null, `${reviewStatus(r, t)} · ${t(`why.${r.trigger}`)} · ${t('position', r)}`),
            h('dl', null, pair('provider', describe(r, t)), pair('effort', r.reasoningEffort ?? t('autoEffort')), pair('recordedWindow', r.contextWindow ?? t('notRecorded')),
              hasOutputLimit(r) && pair('recordedOutputLimit', r.outputLimit), pair('elapsed', r.elapsedMs == null ? t('unknown') : t('ms', { n: Math.round(r.elapsedMs) }))),
            h('h3', null, t('opinion')), h('p', { className: 'opinion' }, r.opinion || (r.status === 'running' ? t('pending') : t('nonote'))),
            h('h3', null, t('usage')), h('dl', null, fields.map(k => pair(k, r.usage?.[k] ?? t('unknown')))))),
          page.total > 20 && h('div', { className: 'actions' }, button(t('prev'), { disabled: offset === 0, onClick: () => go(offset - 20) }), t('page', { page: 1 + Math.floor(offset / 20), pages: Math.ceil(page.total / 20) }), button(t('next'), { disabled: offset + 20 >= page.total, onClick: () => go(offset + 20) })));
      }
      function Dialog({ view, t }) {
        const ref = R.useRef(null), titleId = R.useId();
        R.useLayoutEffect(() => { const d = ref.current; d.showModal(); return () => { d.close(); }; }, []);
        const close = () => publish(null);
        return h('dialog', { ref, className: 'dadv', 'data-testid': 'dsh-advisor-dialog', 'aria-labelledby': titleId, onCancel: e => { e.preventDefault(); close(); } },
          h(Styles), h('div', { className: 'row' }, h('h2', { id: titleId }, t(view.kind === 'history' ? 'history' : view.id == null ? 'defaultTitle' : 'sessionTitle')), button('×', { onClick: close, title: t('close'), 'aria-label': t('close') })),
          view.kind === 'history' ? h(History, { id: view.id, t }) : h(Picker, { id: view.id, t, close }));
      }
      function Overlay({ t }) { const view = R.useSyncExternalStore(subscribe, () => open); return view && h(Dialog, { key: JSON.stringify(view), view, t }); }
      // 会话顾问侧栏：选择内容开始。
      function flyCatalog(value) {
        const named = x => typeof x?.id === 'string' && !!x.id && typeof x.name === 'string';
        return Array.isArray(value) && value.every(g => named(g) && Array.isArray(g.models) && g.models.every(m =>
          named(m) && Array.isArray(m.efforts) && m.efforts.every(named))) ? value : null;
      }
      function flyModel(groups, target) {
        return target && groups?.find(g => g.id === target.provider)?.models.find(m => m.id === target.model);
      }
      function sameFlyChoice(a, b) { return keyOf(a) === keyOf(b) && a?.reasoningEffort === b?.reasoningEffort; }
      function flyIntent(groups, target, effort) {
        if (!groups) return null;
        if (target === null) return effort === undefined ? { value: null } : null;
        const row = flyModel(groups, target);
        if (!row) return null;
        const route = { provider: target.provider, model: row.id };
        if (effort === undefined && row.efforts.length) return { drill: route };
        if (effort !== undefined && (!row.efforts.length || (effort !== null && !row.efforts.some(e => e.id === effort)))) return null;
        return { value: choiceOf({ ...route, reasoningEffort: effort }) };
      }
      function ChoiceMenu({ id, t, close, locked: ownerLocked, feed: f, reportFailure }) {
        const mounted = R.useRef(false), busy = useMenuBusy(id), [seq, reload] = R.useReducer(n => n + 1, 0);
        R.useLayoutEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
        const write = { busy, run: (task, done, fail) => menuWrites.run(id, task, () => { if (mounted.current) done(); }, e => {
          if (mounted.current) fail(e); else reportFailure(issueText(t, 'writeError', e));
        }) };
        const [result, setResult] = R.useState(null), [base, setBase] = R.useState(null);
        const [pane, setPane] = R.useState(null), [failure, setFailure] = R.useState(null);
        R.useEffect(() => {
          if (!f.s || f.error) return;
          setBase(old => old?.id === id && old?.seq === seq ? old : { id, seq, value: choiceOf(f.s.selection) });
        }, [id, seq, f.s, f.error]);
        R.useEffect(() => {
          const ac = requestScope();
          rpc('catalog', {}, ac.signal).then(value => {
            if (ac.signal.aborted) return;
            const groups = flyCatalog(value);
            setResult(groups ? { seq, groups } : { seq, issue: new RpcIssue('unknownFailure') });
          }, issue => { if (!ac.signal.aborted) setResult({ seq, issue }); });
          return ac.abort;
        }, [seq]);
        const expected = base?.id === id && base?.seq === seq ? base.value : undefined;
        const read = result?.seq === seq ? result : null, groups = read?.groups;
        const changed = expected !== undefined && !!f.s && !sameFlyChoice(expected, f.s.selection);
        const locked = ownerLocked || !canEditChoice(f, write.busy, expected, groups) || !!failure || changed;
        function retryReads() { setPane(null); setFailure(null); f.retry(); reload(); }
        function choose(target, effort) {
          if (locked) return;
          const intent = flyIntent(groups, target, effort);
          if (!intent) { setFailure(new RpcIssue('missingModel')); return; }
          if (intent.drill) { setPane(intent.drill); return; }
          // 只在用户点选终项时保存；请求失败不回放旧点击，重读后由用户确认。
          return write.run(signal => rpc('select', { ...(id == null ? {} : { sessionId: id }), expected, value: intent.value }, signal), close, setFailure);
        }
        const caption = (text, role) => h('div', { className: 'dadv-fly-caption', role }, text);
        function item(label, props, checked, suffix) {
          return h('button', { type: 'button', className: 'dadv-fly-item', tabIndex: -1,
            role: checked == null ? 'menuitem' : 'menuitemradio', 'aria-checked': checked, ...props },
            h('span', { className: 'dadv-fly-label', title: label }, label), h('span', { className: 'dadv-fly-rail', 'aria-hidden': true },
              checked && h('span', { className: 'dadv-fly-mark' }, '✓'), suffix && h('span', { className: 'dadv-fly-value' }, suffix)));
        }
        const refresh = label => item(t(label), { disabled: write.busy, onClick: retryReads, 'data-testid': 'dsh-advisor-fly-reload' });
        const errors = [f.error, read?.issue && issueText(t, 'catalogError', read.issue),
          (changed && !write.busy || failure?.message === 'conflict') ? t('flyChanged') : failure && issueText(t, 'writeError', failure)].filter(Boolean);
        if (errors.length) return h(R.Fragment, null, h('div', { className: 'dadv-fly-error', role: 'alert' }, errors.map((text, i) => h('div', { key: i }, text))), refresh('verifyPolicy'));
        if (expected === undefined || !groups || !f.s) return caption(t('loading'), 'status');
        const savedModel = flyModel(groups, expected), row = flyModel(groups, pane), same = !!pane && keyOf(expected) === keyOf(pane);
        const staleEffort = !!expected?.reasoningEffort && !savedModel?.efforts.some(e => e.id === expected.reasoningEffort);
        const unavailable = !!expected && (!savedModel || staleEffort), incomplete = groups.filter(g => g.incomplete);
        const isEmpty = !groups.some(g => g.models.length);
        const radio = (label, target, effort, checked, props) => item(label, { disabled: locked, onClick: () => choose(target, effort), ...props }, checked, props['data-advisor-drill'] ? '›' : undefined);
        const missing = () => item(t('unavailable'), { disabled: true }, true);
        return h(R.Fragment, null,
          row ? h(R.Fragment, null,
            item(t('flyBack'), { 'data-advisor-back': true, 'data-testid': 'dsh-advisor-fly-back', disabled: write.busy, onClick: () => setPane(null) }),
            h('div', { className: 'dadv-fly-title' }, `${row.name} · ${t('effort')}`), caption(t('flyEffortHint')),
            same && staleEffort && missing(),
            radio(t('autoEffort'), pane, null, same && !expected.reasoningEffort, { 'data-testid': 'dsh-advisor-fly-effort' }),
            row.efforts.map(e => radio(e.name, pane, e.id, same && e.id === expected.reasoningEffort, { key: e.id, 'data-testid': 'dsh-advisor-fly-effort' }))) : h(R.Fragment, null,
            h('div', { className: 'dadv-fly-title' }, t('model')), caption(t('flyPickHint')),
            radio(t('none'), null, undefined, expected === null, { 'data-testid': 'dsh-advisor-fly-none' }),
            expected && !savedModel && missing(),
            groups.filter(g => g.models.length).map(g => h('div', { key: g.id, role: 'group', 'aria-label': g.name },
              h('div', { className: 'dadv-fly-title', 'aria-hidden': true }, g.name), g.models.map(m => {
                const route = { provider: g.id, model: m.id }, drill = !!m.efforts.length;
                return radio(m.name, route, undefined, keyOf(expected) === keyOf(route), {
                  key: m.id, 'data-advisor-model-key': keyOf(route), 'data-testid': 'dsh-advisor-fly-model',
                  ...(drill ? { 'data-advisor-drill': true, 'aria-haspopup': 'menu' } : {}),
                });
              }))),
            unavailable && caption(t('missing')), isEmpty && !incomplete.length && caption(t('noModels')),
            incomplete.length > 0 && caption(t('incomplete', { names: incomplete.map(g => g.name).join('、') })),
            (isEmpty || incomplete.length > 0 || unavailable) && refresh('reload')),
          !f.s.policy.enabled && caption(t('disabledHint')), write.busy && caption(t('saving'), 'status'));
      }
      // 会话顾问侧栏：选择内容结束。
      function SessionAdvisorMenu(props) {
        const f = useFeed(props.sessionId, props.t);
        // 不保留隐藏的菜单节点。关闭时连同子菜单、悬停定时器和目录读取一并卸载。
        return showSessionAdvisor(f) ? h(ModelMenu, { ...props, key: props.sessionId, feed: f }) : null;
      }
      const arrow = () => h('svg', { className: 'dadv-menu-arrow', width: 12, height: 12, viewBox: '0 0 12 12', fill: 'none', 'aria-hidden': true }, h('path', { d: 'm4.5 2.75 3.25 3.25-3.25 3.25', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round', strokeLinejoin: 'round' }));
      // 手动 popover 只把绘制提升到顶层，不改 DOM 归属，也不生成遮罩或焦点陷阱。
      // 因此 DSH 的「点在外面 / 焦点已离开」判断仍能认出这是原模型菜单的一部分。
      function ModelMenu({ t, sessionId, locked, dismiss, reportFailure, feed: f }) {
        const saving = useMenuBusy(sessionId), flyId = R.useId(), [expanded, expand] = R.useState(false), [showReturn, setReturn] = R.useState(false);
        const seat = R.useRef(null), row = R.useRef(null), fly = R.useRef(null), timer = R.useRef(0);
        const pinned = R.useRef(false), seek = R.useRef(false), drillKey = R.useRef(null);
        const clearTimer = () => { clearTimeout(timer.current); timer.current = 0; };
        const rows = el => Array.from(el.querySelectorAll('button:not(:disabled)')).filter(b => b.getClientRects().length);
        function focusItem(b) {
          const el = fly.current; if (!el || !b) return;
          b.focus({ preventScroll: true });
          const box = el.getBoundingClientRect(), item = b.getBoundingClientRect();
          if (item.bottom > box.bottom - 4) el.scrollTop += item.bottom - box.bottom + 4;
          else if (item.top < box.top + 4) el.scrollTop -= box.top - item.top + 4;
        }
        function focusChoice() {
          const el = fly.current; if (!seek.current || !el || el.ownerDocument.activeElement !== el) return;
          const options = rows(el), insideDrill = !!el.querySelector('[data-advisor-back]');
          const previous = !insideDrill && drillKey.current && options.find(b => b.dataset.advisorModelKey === drillKey.current);
          const target = previous || options.find(b => b.getAttribute('aria-checked') === 'true') || options.find(b => !b.hasAttribute('data-advisor-back') && !b.hasAttribute('data-advisor-return'));
          if (target) { if (previous) drillKey.current = null; seek.current = false; focusItem(target); }
        }
        function enter() {
          if (locked || menuWrites.busy(sessionId)) return;
          clearTimer(); pinned.current = true; seek.current = true;
          if (expanded && fly.current) { fly.current.focus({ preventScroll: true }); focusChoice(); }
          else { row.current?.focus({ preventScroll: true }); expand(true); }
        }
        function leave(restore = false) {
          clearTimer(); seek.current = false; pinned.current = false; drillKey.current = null;
          if (restore) row.current?.focus({ preventScroll: true });
          expand(false); setReturn(false);
        }
        function back() {
          const button = fly.current?.querySelector('[data-advisor-back]');
          if (button && !button.disabled) button.click(); else leave(true);
        }
        function mouse(e) { return e.pointerType === 'mouse' && e.currentTarget.ownerDocument.defaultView.matchMedia('(hover: hover) and (pointer: fine)').matches; }
        R.useEffect(() => { if (locked) leave(false); return clearTimer; }, [sessionId, locked]);
        R.useLayoutEffect(() => {
          if (!expanded || !row.current || !fly.current) return;
          const anchor = row.current, el = fly.current, doc = el.ownerDocument, win = doc.defaultView, vv = win.visualViewport;
          let frame = 0;
          function position() {
            frame = 0; if (!anchor.isConnected || !el.isConnected) return;
            const a = anchor.getBoundingClientRect();
            const v = { x: vv?.offsetLeft || 0, y: vv?.offsetTop || 0, width: vv?.width || doc.documentElement.clientWidth, height: vv?.height || doc.documentElement.clientHeight };
            const place = h => flyPlacement(a, v, h);
            el.style.maxHeight = `${Math.max(1, Math.min(360, v.height - 16))}px`;
            const { width, side, x } = place(0); el.style.width = `${width}px`; el.dataset.side = side;
            el.style.left = `${x}px`; el.style.top = `${place(el.offsetHeight).y}px`;
            setReturn(side === 'stack' && !el.querySelector('[data-advisor-back]'));
          }
          function queue() { if (!frame) frame = win.requestAnimationFrame(position); }
          function outside(e) { if (!seat.current?.contains(e.target)) leave(el.contains(doc.activeElement)); }
          function scroll(e) { if (!el.contains(e.target)) queue(); }
          el.showPopover(); position();
          // 指针预览也把按键交给这一层，但不聚焦任何可写选项，回车不会误选模型。
          el.focus({ preventScroll: true }); if (pinned.current) focusChoice();
          const size = new ResizeObserver(queue); size.observe(anchor); size.observe(el);
          const items = new MutationObserver(() => { queue(); focusChoice(); });
          items.observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ['disabled', 'aria-checked'] });
          doc.addEventListener('pointerdown', outside, true); doc.addEventListener('scroll', scroll, true);
          win.addEventListener('resize', queue); vv?.addEventListener('resize', queue); vv?.addEventListener('scroll', queue);
          return () => {
            size.disconnect(); items.disconnect(); win.cancelAnimationFrame(frame);
            doc.removeEventListener('pointerdown', outside, true); doc.removeEventListener('scroll', scroll, true);
            win.removeEventListener('resize', queue); vv?.removeEventListener('resize', queue); vv?.removeEventListener('scroll', queue);
            if (el.matches(':popover-open')) el.hidePopover();
          };
        }, [expanded, sessionId]);
        function flyKeys(e) {
          if (e.nativeEvent.isComposing || e.altKey || e.ctrlKey || e.metaKey) return;
          const el = fly.current, buttons = rows(el), focused = el.ownerDocument.activeElement, at = buttons.indexOf(focused);
          if (!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home','End','Escape','Enter',' ','Tab'].includes(e.key)) return;
          e.stopPropagation(); clearTimer(); pinned.current = true;
          // Tab 正常离开整个菜单，不因浏览焦点而保存或误改上层主模型。
          if (e.key === 'Tab' && !e.shiftKey) { dismiss(); return; }
          e.preventDefault();
          if (['Escape','ArrowLeft','Tab'].includes(e.key)) { if (!e.repeat) back(); return; }
          if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') {
            if (!e.repeat && at < 0) { seek.current = true; focusChoice(); }
            else if (!e.repeat && (e.key !== 'ArrowRight' || focused.hasAttribute('data-advisor-drill'))) focused.click();
            return;
          }
          if (!buttons.length) return;
          const n = e.key === 'Home' ? 0 : e.key === 'End' ? buttons.length - 1 : e.key === 'ArrowUp' ? (at < 0 ? buttons.length - 1 : (at + buttons.length - 1) % buttons.length) : (at + 1) % buttons.length;
          seek.current = false; focusItem(buttons[n]);
        }
        const current = f.s?.selection;
        const value = saving ? t('saving') : f.s ? current?.model || t('none') : f.error ? '' : '…';
        return h('div', { className: 'dadv-menu-seat', ref: seat,
          onPointerEnter: e => { if (!mouse(e)) return; clearTimer(); if (!locked && !expanded && !saving) timer.current = setTimeout(() => { if (!menuWrites.busy(sessionId)) { seek.current = false; expand(true); } }, 200); },
          onPointerLeave: e => { if (!mouse(e)) return; clearTimer(); if (expanded && !pinned.current) timer.current = setTimeout(() => leave(!!fly.current?.contains(fly.current.ownerDocument.activeElement)), 320); },
          onBlur: e => { if (expanded && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) leave(false); },
        }, h(Styles), h('button', { ref: row, type: 'button', role: 'menuitem', className: 'dadv-menu', 'data-testid': 'dsh-advisor-session-picker', disabled: locked, 'aria-busy': saving,
          'aria-haspopup': 'menu', 'aria-expanded': expanded, 'aria-controls': expanded ? flyId : undefined,
          onClick: () => expanded && pinned.current ? leave(true) : enter(),
          onKeyDown: e => { if (!e.nativeEvent.isComposing && ['ArrowRight','Enter',' '].includes(e.key)) { e.preventDefault(); e.stopPropagation(); if (!e.repeat) enter(); } },
        }, h('span', { className: 'dadv-menu-label' }, t('sessionTitle')), h('span', { className: 'dadv-menu-value', title: current ? describe(current,t) : undefined }, value), arrow()),
        expanded && h('div', { ref: fly, id: flyId, className: 'dadv-fly', popover: 'manual', role: 'menu', 'aria-label': t('sessionTitle'), 'data-testid': 'dsh-advisor-flyout', tabIndex: -1, onKeyDown: flyKeys,
          onClickCapture: e => {
            const b = e.target.closest?.('button'); if (!b || b.disabled) return;
            clearTimer(); pinned.current = true; seek.current = true;
            if (b.hasAttribute('data-advisor-drill')) drillKey.current = b.dataset.advisorModelKey;
            // 下一级将卸载当前行；保存中按钮也会禁用。先把焦点放在不会消失的菜单上。
            fly.current?.focus({ preventScroll: true });
          },
        }, showReturn && h('button', { type: 'button', role: 'menuitem', className: 'dadv-fly-item dadv-fly-return', 'data-advisor-return': '', onClick: () => leave(true) }, arrow(), t('flyParent')),
        h(ChoiceMenu, { key: sessionId, id: sessionId, t, feed: f, locked, close: dismiss, reportFailure })));
      }
      // 首页的输入条不会渲染 composer.dock；已建立的普通空会话复用同一个只读入口。
      const HomeDock = onlyOrdinary(Dock);
      function Home({ t, sessionId }) { return h(R.Fragment, null, h(Styles), button(t('defaultTitle'), { className: 'dadv-trigger', 'data-testid': 'dsh-advisor-default-picker', 'aria-haspopup': 'dialog', onClick: () => openPicker(null) }), h(HomeDock, { t, sessionId })); }
      function Dock({ t, sessionId }) {
        const f = useFeed(sessionId, t);
        // overlay 属于整个外壳。发起窗口的会话离开后关闭它，让两类读取各自取消。
        R.useLayoutEffect(() => () => { if (open?.kind === 'history' && open.id === sessionId) publish(null); }, [sessionId]);
        const root = { className: 'dadv-dock', 'data-testid': 'dsh-advisor-dock' };
        if (f.error) return h('div', root, h(Styles), h('span', { role: 'status' }, f.error), button(t('retry'), { className: 'dadv-trigger', onClick: f.retry }));
        if (!showHistoryEntry(f.s)) return null;
        const entry = button(f.s.total ? t('count', { n: f.s.total }) : t('history'), { className: 'dadv-trigger', 'aria-haspopup': 'dialog', onClick: () => publish({ kind: 'history', id: sessionId }) });
        if (!f.s.latest) return h('div', root, h(Styles), entry);
        const label = reviewStatus(f.s.latest, t, true);
        return h('div', root, h(Styles), h('span', { role: 'status', 'aria-live': 'polite' }, label), entry);
      }
      function onlyOrdinary(Component) {
        return props => props.sessionId && ctx.sessions.subagentAddress(props.sessionId) === undefined ? h(Component, props) : null;
      }
      function slot(name, Component, options = {}) { ctx.slots.inject(name, () => ctx.slots.register({ name, id: 'dsh-advisor', locale: ns, ...options }, Component)); }
      slot('settings.section', Settings, { order: 65, label: () => translate('title') });
      slot('conversation.hero.options', Home, { order: 60 });
      slot('conversation.input.model.options', onlyOrdinary(SessionAdvisorMenu), { order: 60 });
      slot('conversation.composer.dock', onlyOrdinary(Dock), { order: 60 });
      slot('shell.overlay', Overlay);
    } };
  },
});
