(() => {
  const copy = {
    zh: {
      navDashboard: "总览",
      navProfile: "运动员档案",
      dashboardRecordsLabel: "本次会话的实际评估记录",
      dashboardGoalsLabel: "本次会话的目标",
      dashboardLatestLabel: "最近一条记录",
      backendStatus: "Supabase 后端未配置（计划区域：亚太）。当前没有登录、云端保存或上传；记录和目标仅驻留页面内存，刷新即清除。",
      measurementProvenance: "客观测量：仅按你或家人输入的数值记录，系统不会验证设备或测试流程。对比前请注明是否沿用相同设置。",
      protocolLabel: "本次测试设置",
      protocolUnknown: "不同或不确定",
      protocolSame: "与上一条记录使用相同场地、方式和设备",
      protocolHint: "只有在你确认设置一致时，档案才显示原始数值变化；不会判断变好或变差。",
      coachObservationTitle: "教练观察（非体测）",
      coachObservationProvenance: "以下是家庭转述的教练观察，不是系统验证的教练评估；留空表示未记录，不参与任何数值计算。",
      coachBallControl: "控球与运球",
      coachShooting: "投篮动作与移动",
      coachAwareness: "比赛判断与团队协作",
      observationNotRecorded: "未记录",
      observationEmerging: "正在发展",
      observationConsistent: "表现稳定",
      profileEyebrow: "运动员档案",
      profileTitle: "只看你真实记录的成长。",
      profileIntro: "这里仅显示本次页面会话中提交的实际数据，不写入浏览器存储或云端。",
      profileSummaryTitle: "当前档案",
      profileNoRecord: "尚无实际评估记录。完成并提交一份非演示评估后，档案会显示该记录。",
      profileSummary: (sport, age, date) => `最近实际记录：${sport} · ${age} 岁 · ${date}。不收集姓名或出生日期。`,
      goalCategory: "成长目标",
      goalSkills: "篮球技能",
      goalFitness: "安全体能与恢复",
      goalStudy: "学业与升学准备",
      goalDescription: "具体目标（不填写姓名、联系方式或健康隐私）",
      goalPlaceholder: "例如：每周练习两次左手运球",
      addGoal: "添加到本次会话",
      goalAdded: "已添加到本次会话目标",
      historyTitle: "实际记录与自我对比",
      historyDisclaimer: "只比较本次会话中手动提交的记录。原始数值变化不是表现结论或排名；刷新页面即清除。",
      historyEmpty: "完成并提交实际评估后，这里才会出现记录。演示数据不会进入档案。",
      historyMeasurements: "客观测量（本人/家人输入，未验证）",
      historyObservations: "教练观察（家人转述，未验证）",
      historyNoMeasures: "本条记录没有填写客观测量。",
      historyNoObservations: "本条记录没有填写教练观察。",
      historyDelta: "与上一条实际记录的原始数值变化（仅在确认测试设置相同时显示）：",
      historySameSetupRequired: "要比较变化，请在本次评估中确认测试设置与上一条记录一致。",
      clearSession: "清除本次会话档案与目标",
      clearSessionConfirm: "清除本次页面会话中的实际评估记录和目标？此操作无法撤销。",
      clearDemo: "清除演示数据，重新填写实际数值",
      demoLoaded: "当前表单含演示数据；演示报告不会进入档案或历史记录。请清除后重新输入实际测量。",
      demoExcluded: "该报告使用演示数据，已排除在档案和历史记录之外。",
      demoCleared: "演示数据已清除。请只填写实际记录。",
      unitCm: "厘米",
      unitSeconds: "秒",
      unitKg: "千克",
      metrics: {
        height: "身高",
        wingspan: "臂展",
        jump: "原地纵跳",
        sprint: "20 米冲刺",
        shuttle: "5–10–5 折返跑",
        bodyMass: "体重",
        muscleMass: "肌肉量估算",
        grip: "握力计测试"
      },
      observations: {
        ballControl: "控球与运球",
        shooting: "投篮动作与移动",
        awareness: "比赛判断与团队协作",
        emerging: "正在发展",
        consistent: "表现稳定"
      },
      sports: {
        basketball: "篮球",
        football: "足球",
        tennis: "网球",
        golf: "高尔夫",
        swimming: "游泳",
        athletics: "田径",
        volleyball: "排球"
      }
    },
    en: {
      navDashboard: "Dashboard",
      navProfile: "Athlete profile",
      dashboardRecordsLabel: "Actual assessments in this session",
      dashboardGoalsLabel: "Goals in this session",
      dashboardLatestLabel: "Latest record",
      backendStatus: "Supabase is not configured (planned region: Asia Pacific). There is no sign-in, cloud save, or upload; records and goals stay in page memory and clear on refresh.",
      measurementProvenance: "Objective measurements: only values entered by you or your family are recorded. Equipment and testing procedures are not verified; note whether the setup matches before comparing.",
      protocolLabel: "Test setup for this record",
      protocolUnknown: "Different or unknown",
      protocolSame: "Same surface, method, and equipment as the previous record",
      protocolHint: "Raw value changes appear only when you confirm a matching setup; no improvement/worsening judgment is made.",
      coachObservationTitle: "Coach observations (not physical tests)",
      coachObservationProvenance: "These are coach observations reported by family, not independently verified. Blank means not recorded; they are not used in numerical calculations.",
      coachBallControl: "Ball control and handling",
      coachShooting: "Shooting mechanics and movement",
      coachAwareness: "Game awareness and teamwork",
      observationNotRecorded: "Not recorded",
      observationEmerging: "Developing",
      observationConsistent: "Consistent",
      profileEyebrow: "Athlete profile",
      profileTitle: "Track only what you actually record.",
      profileIntro: "Only actual submissions in this page session appear here. Nothing is written to browser storage or the cloud.",
      profileSummaryTitle: "Current profile",
      profileNoRecord: "No actual assessment records yet. Submit a non-demo assessment to add a record to this session profile.",
      profileSummary: (sport, age, date) => `Latest actual record: ${sport} · age ${age} · ${date}. No name or birth date is collected.`,
      goalCategory: "Development goal",
      goalSkills: "Basketball skills",
      goalFitness: "Safe fitness and recovery",
      goalStudy: "Study and pathway preparation",
      goalDescription: "Specific goal (do not enter names, contact details, or private health information)",
      goalPlaceholder: "For example: practise left-hand dribbling twice a week",
      addGoal: "Add to this session",
      goalAdded: "Added to this session's goals",
      historyTitle: "Actual records and self-comparison",
      historyDisclaimer: "Only manually submitted records in this session are compared. Raw changes are not performance judgments or rankings; refreshing clears them.",
      historyEmpty: "Actual assessments will appear here after submission. Demo values are never added to the profile.",
      historyMeasurements: "Objective measurements (athlete/family-entered, unverified)",
      historyObservations: "Coach observations (family-reported, unverified)",
      historyNoMeasures: "No objective measurements were entered for this record.",
      historyNoObservations: "No coach observations were entered for this record.",
      historyDelta: "Raw value changes from the previous actual record (shown only when the setup is confirmed the same):",
      historySameSetupRequired: "To compare changes, confirm the test setup matches the previous record in this assessment.",
      clearSession: "Clear this session's profile and goals",
      clearSessionConfirm: "Clear actual assessment records and goals from this page session? This cannot be undone.",
      clearDemo: "Clear demo values and re-enter actual measurements",
      demoLoaded: "This form contains demo values. Demo reports are excluded from profile/history. Clear them and enter actual measurements.",
      demoExcluded: "This report uses demo values and was excluded from the profile and history.",
      demoCleared: "Demo values cleared. Enter only actual measurements.",
      unitCm: "cm",
      unitSeconds: "s",
      unitKg: "kg",
      metrics: {
        height: "Height",
        wingspan: "Wingspan",
        jump: "Standing vertical jump",
        sprint: "20 m sprint",
        shuttle: "5–10–5 shuttle",
        bodyMass: "Body mass",
        muscleMass: "Estimated muscle mass",
        grip: "Handgrip test"
      },
      observations: {
        ballControl: "Ball control and handling",
        shooting: "Shooting mechanics and movement",
        awareness: "Game awareness and teamwork",
        emerging: "Developing",
        consistent: "Consistent"
      },
      sports: {
        basketball: "Basketball",
        football: "Football / soccer",
        tennis: "Tennis",
        golf: "Golf",
        swimming: "Swimming",
        athletics: "Track & field",
        volleyball: "Volleyball"
      }
    }
  };

  const metricSpecs = [
    ["height", "unitCm"],
    ["wingspan", "unitCm"],
    ["jump", "unitCm"],
    ["sprint", "unitSeconds"],
    ["shuttle", "unitSeconds"],
    ["bodyMass", "unitKg"],
    ["muscleMass", "unitKg"],
    ["grip", "unitKg"]
  ];
  const form = document.getElementById("player-form");
  const goalForm = document.getElementById("goal-form");
  const goalDescription = document.getElementById("goal-description");
  const goalCategory = document.getElementById("goal-category");
  const goalList = document.getElementById("goal-list");
  const historyList = document.getElementById("assessment-history");
  const profileSummary = document.getElementById("profile-summary");
  const backendStatus = document.getElementById("backend-status");
  const recordCount = document.getElementById("dashboard-record-count");
  const goalCount = document.getElementById("dashboard-goal-count");
  const latestRecord = document.getElementById("dashboard-latest");
  const demoStatus = document.getElementById("demo-data-status");
  const clearDemoButton = document.getElementById("clear-demo-data");
  const sessionRecords = [];
  const sessionGoals = [];
  let language = document.documentElement.lang === "en" ? "en" : "zh";
  let demoDataActive = false;

  function dateLabel(isoDate) {
    return new Intl.DateTimeFormat(language === "zh" ? "zh-CN" : "en", {
      dateStyle: "medium",
      timeStyle: "short"
    }).format(new Date(isoDate));
  }

  function createTextElement(tagName, text, className) {
    const element = document.createElement(tagName);
    element.textContent = text;
    if (className) element.className = className;
    return element;
  }

  function renderDashboard() {
    recordCount.textContent = String(sessionRecords.length);
    goalCount.textContent = String(sessionGoals.length);
    latestRecord.textContent = sessionRecords.length
      ? dateLabel(sessionRecords[sessionRecords.length - 1].createdAt)
      : "—";
  }

  function renderGoals(text) {
    goalList.replaceChildren();
    sessionGoals.forEach(goal => {
      const item = document.createElement("li");
      item.append(
        createTextElement("strong", `${text.goalCategories[goal.category]}: `),
        document.createTextNode(goal.description)
      );
      goalList.append(item);
    });
  }

  function formatMetric(value, unit) {
    if (value === null || value === undefined) return null;
    const digits = unit === "unitSeconds" || unit === "unitKg" ? 1 : 0;
    return `${Number(value).toFixed(digits)} ${unit}`;
  }

  function measurementRows(record, text) {
    const measurements = record.profile.measurements || {};
    const optionalMeasures = {
      bodyMass: record.profile.bodyMass,
      muscleMass: record.profile.muscleMass,
      grip: record.profile.grip
    };
    const values = { ...measurements, ...optionalMeasures };
    return metricSpecs
      .filter(([key]) => values[key] !== null && values[key] !== undefined)
      .map(([key, unitKey]) => `${text.metrics[key]}: ${formatMetric(values[key], text[unitKey])}`);
  }

  function observationRows(record, text) {
    const observations = record.profile.coachObservations || {};
    return ["ballControl", "shooting", "awareness"]
      .filter(key => observations[key])
      .map(key => `${text.observations[key]}: ${text.observations[observations[key]]}`);
  }

  function rawChanges(current, previous, text) {
    if (
      !previous ||
      current.profile.measurementProtocol !== "same_as_previous" ||
      current.profile.sport !== "basketball" ||
      previous.profile.sport !== "basketball"
    ) return [];

    const currentValues = {
      ...(current.profile.measurements || {}),
      bodyMass: current.profile.bodyMass,
      muscleMass: current.profile.muscleMass,
      grip: current.profile.grip
    };
    const previousValues = {
      ...(previous.profile.measurements || {}),
      bodyMass: previous.profile.bodyMass,
      muscleMass: previous.profile.muscleMass,
      grip: previous.profile.grip
    };

    return metricSpecs
      .filter(([key]) =>
        currentValues[key] !== null && currentValues[key] !== undefined &&
        previousValues[key] !== null && previousValues[key] !== undefined
      )
      .map(([key, unitKey]) => {
        const delta = Number(currentValues[key]) - Number(previousValues[key]);
        const digits = unitKey === "unitSeconds" || unitKey === "unitKg" ? 1 : 0;
        const signed = delta > 0 ? "+" : "";
        return `${text.metrics[key]}: ${signed}${delta.toFixed(digits)} ${text[unitKey]}`;
      });
  }

  function renderHistory(text) {
    historyList.replaceChildren();
    if (!sessionRecords.length) {
      historyList.append(createTextElement("p", text.historyEmpty, "history-empty"));
      return;
    }

    const records = [...sessionRecords].reverse();
    records.forEach((record, reverseIndex) => {
      const originalIndex = sessionRecords.length - 1 - reverseIndex;
      const previous = originalIndex > 0 ? sessionRecords[originalIndex - 1] : null;
      const entry = document.createElement("article");
      entry.className = "history-entry";

      const heading = document.createElement("header");
      heading.append(
        createTextElement("strong", `${text.sports[record.profile.sport] || record.profile.sport} · ${record.profile.ageBand}`),
        createTextElement("time", dateLabel(record.createdAt))
      );
      entry.append(heading);

      const measurements = measurementRows(record, text);
      entry.append(createTextElement("strong", text.historyMeasurements));
      entry.append(measurements.length
        ? (() => {
          const list = document.createElement("ul");
          measurements.forEach(value => list.append(createTextElement("li", value)));
          return list;
        })()
        : createTextElement("p", text.historyNoMeasures, "profile-copy"));

      const observations = observationRows(record, text);
      entry.append(createTextElement("strong", text.historyObservations));
      entry.append(observations.length
        ? (() => {
          const list = document.createElement("ul");
          observations.forEach(value => list.append(createTextElement("li", value)));
          return list;
        })()
        : createTextElement("p", text.historyNoObservations, "profile-copy"));

      const changes = rawChanges(record, previous, text);
      if (changes.length) {
        const changeBlock = document.createElement("div");
        changeBlock.className = "history-delta";
        changeBlock.append(createTextElement("strong", text.historyDelta));
        const list = document.createElement("ul");
        changes.forEach(value => list.append(createTextElement("li", value)));
        changeBlock.append(list);
        entry.append(changeBlock);
      } else if (previous && record.profile.sport === "basketball") {
        entry.append(createTextElement("p", text.historySameSetupRequired, "history-delta"));
      }
      historyList.append(entry);
    });
  }

  function renderProfile(text) {
    const latest = sessionRecords[sessionRecords.length - 1];
    profileSummary.textContent = latest
      ? text.profileSummary(
        text.sports[latest.profile.sport] || latest.profile.sport,
        latest.profile.ageBand,
        dateLabel(latest.createdAt)
      )
      : text.profileNoRecord;
    renderDashboard();
    renderGoals(text);
    renderHistory(text);
  }

  function applyLanguage(nextLanguage) {
    language = nextLanguage === "en" ? "en" : "zh";
    const text = copy[language];
    document.querySelectorAll("[data-v2-i18n]").forEach(element => {
      const value = text[element.dataset.v2I18n];
      if (typeof value === "string") element.textContent = value;
    });
    const goalDescriptionLabel = document.querySelector('label[for="goal-description"]');
    goalDescription.placeholder = text.goalPlaceholder;
    if (goalDescriptionLabel) goalDescription.setAttribute("aria-label", text.goalDescription);
    backendStatus.textContent = text.backendStatus;
    renderProfile(text);
  }

  window.addEventListener("nextgen:assessment", event => {
    if (demoDataActive || !event.detail?.report) {
      demoStatus.textContent = copy[language].demoExcluded;
      demoStatus.hidden = false;
      return;
    }
    const profile = event.detail.report.profile;
    sessionRecords.push({
      createdAt: new Date().toISOString(),
      profile: {
        ...profile,
        measurements: { ...profile.measurements },
        coachObservations: { ...profile.coachObservations }
      }
    });
    renderProfile(copy[language]);
  });

  window.addEventListener("nextgen:demo-fill", () => {
    demoDataActive = true;
    demoStatus.textContent = copy[language].demoLoaded;
    demoStatus.hidden = false;
    clearDemoButton.hidden = false;
  });

  clearDemoButton.addEventListener("click", () => {
    form.reset();
    document.getElementById("sport").value = "basketball";
    document.getElementById("age-band").value = "";
    document.getElementById("measurement-protocol").value = "unknown";
    demoDataActive = false;
    demoStatus.textContent = copy[language].demoCleared;
    demoStatus.hidden = false;
    clearDemoButton.hidden = true;
    window.dispatchEvent(new CustomEvent("nextgen:clear-report"));
    document.getElementById("sport").focus();
  });

  goalForm.addEventListener("submit", event => {
    event.preventDefault();
    const description = goalDescription.value.trim();
    if (!description) return;
    sessionGoals.push({ category: goalCategory.value, description });
    goalDescription.value = "";
    renderProfile(copy[language]);
    goalDescription.focus();
  });

  document.getElementById("clear-session-data").addEventListener("click", () => {
    if (!window.confirm(copy[language].clearSessionConfirm)) return;
    sessionRecords.length = 0;
    sessionGoals.length = 0;
    renderProfile(copy[language]);
  });

  copy.zh.goalCategories = { skills: copy.zh.goalSkills, fitness: copy.zh.goalFitness, study: copy.zh.goalStudy };
  copy.en.goalCategories = { skills: copy.en.goalSkills, fitness: copy.en.goalFitness, study: copy.en.goalStudy };
  window.addEventListener("nextgen:language", event => applyLanguage(event.detail?.language));
  applyLanguage(language);
})();
