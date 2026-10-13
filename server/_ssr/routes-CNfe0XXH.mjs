import { n as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { C as ArrowRight, S as ArrowUpRight, _ as CircleAlert, a as MessageSquare, b as CheckCheck, c as Mail, d as GitBranch, f as FileText, g as Clock3, h as Download, i as ShieldCheck, l as ListChecks, m as FileCheckCorner, n as Unplug, o as MessagesSquare, p as FileSpreadsheet, r as Sparkles, s as Menu, t as X, u as Inbox, v as ChevronRight, w as ArrowDownRight, x as CalendarClock, y as Check } from "../_libs/lucide-react.mjs";
import { a as DialogOverlay$1, i as DialogDescription$1, l as Slot, n as DialogClose, o as DialogPortal$1, r as DialogContent$1, s as DialogTitle$1, t as Dialog$1 } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CNfe0XXH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			hero: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm",
			soft: "bg-accent text-accent-foreground hover:bg-accent/80",
			navigation: "text-muted-foreground hover:text-foreground hover:bg-secondary",
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-9 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-10 rounded-md px-8",
			hero: "min-h-12 h-auto px-5 py-3 text-sm rounded-md whitespace-normal text-center",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
var Dialog = Dialog$1;
var DialogPortal = DialogPortal$1;
var DialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
	ref,
	className: cn("fixed inset-0 z-50 bg-foreground/50 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props
}));
DialogOverlay.displayName = DialogOverlay$1.displayName;
var DialogContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Закрыть"
		})]
	})]
})] }));
DialogContent.displayName = DialogContent$1.displayName;
var DialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className),
	...props
});
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
DialogFooter.displayName = "DialogFooter";
var DialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
	ref,
	className: cn("text-lg font-semibold leading-none tracking-tight", className),
	...props
}));
DialogTitle.displayName = DialogTitle$1.displayName;
var DialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
DialogDescription.displayName = DialogDescription$1.displayName;
var demoData = {
	date: "12 октября 2026",
	kpis: [
		{
			label: "Активных поручений",
			value: 37,
			tone: "neutral"
		},
		{
			label: "В срок",
			value: 24,
			tone: "success"
		},
		{
			label: "Требуют внимания",
			value: 8,
			tone: "warning"
		},
		{
			label: "Просрочены",
			value: 5,
			tone: "danger"
		},
		{
			label: "Без срока",
			value: 2,
			tone: "warning"
		},
		{
			label: "Без ответственного",
			value: 1,
			tone: "muted"
		}
	],
	overdueTrend: [
		8,
		7,
		9,
		7,
		6,
		6,
		5
	],
	trendDates: [
		"06 окт",
		"07 окт",
		"08 окт",
		"09 окт",
		"10 окт",
		"11 окт",
		"12 окт"
	],
	decisionsToday: 3
};
var demoTasks = [
	{
		id: "TASK_014",
		title: "Подготовить схему интеграции ERP",
		owner: "EMPLOYEE_07",
		due: "08.10.2026",
		status: "overdue",
		statusLabel: "Просрочено на 4 дня",
		comment: "В переписке отсутствует подтверждение завершения работы.",
		recommendation: "Запросить статус выполнения.",
		source: "Email",
		project: "PROJECT_02"
	},
	{
		id: "TASK_025",
		title: "Согласовать технические требования",
		owner: "EMPLOYEE_12",
		due: "Не указан",
		status: "no-date",
		statusLabel: "Не указан срок",
		comment: "Поручение зафиксировано в протоколе, но срок выполнения не определён.",
		recommendation: "Установить контрольную дату.",
		source: "Протокол совещания",
		project: "PROJECT_04"
	},
	{
		id: "TASK_031",
		title: "Проверить результаты тестирования",
		owner: "Не определён",
		due: "14.10.2026",
		status: "no-owner",
		statusLabel: "Нет ответственного",
		comment: "В переписке задача упоминается несколько раз, но ответственный не назначен.",
		recommendation: "Назначить владельца задачи.",
		source: "Рабочий чат",
		project: "PROJECT_05"
	}
];
var dailySummary = `Доброе утро. Состояние ваших поручений на 12 октября.

Активных поручений: 37
Просроченных: 5
Без срока: 2
Без ответственного: 1
Новых поручений за сутки: 6
Требуют вашего вмешательства: 3

1. PROJECT_02 — просрочка критического поручения 4 дня.
2. PROJECT_05 — отсутствует ответственный.
3. PROJECT_07 — срок изменялся трижды за две недели.

Остальные 29 поручений находятся в работе и не требуют вмешательства.`;
function filterTasks(status) {
	return status === "all" ? demoTasks : demoTasks.filter((task) => task.status === status);
}
function downloadReport() {
	const body = `AI TASK CONTROL · ДЕМОНСТРАЦИОННЫЙ ОТЧЁТ\nВсе данные демонстрационные и вымышленные.\n\n${dailySummary}\n\nВОПРОСЫ, ТРЕБУЮЩИЕ ВНИМАНИЯ\n\n${demoTasks.map((task) => `${task.title}\nПроект: ${task.project}\nОтветственный: ${task.owner}\nСрок: ${task.due}\n${task.comment}\nРекомендация: ${task.recommendation}`).join("\n\n")}`;
	const url = URL.createObjectURL(new Blob(["﻿", body], { type: "text/plain;charset=utf-8" }));
	const link = document.createElement("a");
	link.href = url;
	link.download = "AI-Task-Control-12-10-2026.txt";
	link.click();
	URL.revokeObjectURL(url);
}
function Kpis({ mini = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `kpi-grid ${mini ? "mini-kpis" : ""}`,
		children: demoData.kpis.slice(0, mini ? 4 : 6).map((kpi) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `kpi tone-${kpi.tone}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "kpi-label",
					children: kpi.label
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "kpi-number",
					children: kpi.value
				}),
				!mini && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "kpi-foot",
					children: kpi.tone === "success" ? "Всё по плану" : kpi.tone === "danger" ? "Нужен контроль" : kpi.tone === "warning" ? "Нужны уточнения" : "На 12 октября"
				})
			]
		}, kpi.label))
	});
}
function MiniDashboard() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mini-dashboard",
		"aria-label": "Краткая сводка поручений",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "panel-top",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "panel-brand",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListChecks, {
					size: 14,
					className: "text-primary"
				}), " AI Task Control"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "window-dots",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mini-inner",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mini-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Обзор поручений" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mini-date",
						children: "12 октября 2026"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpis, { mini: true }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "decision-strip",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { size: 15 }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "3 вопроса требуют решения руководителя сегодня" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
							size: 14,
							className: "ml-auto shrink-0"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mini-list",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mini-list-title",
						children: ["Требуют внимания ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted-foreground font-normal",
							children: "Последние обновления"
						})]
					}), demoTasks.map((task) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mini-task",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `status-dot ${task.status}` }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: task.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
									task.owner,
									" · ",
									task.project
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `status-tag ${task.status}`,
								children: task.status === "overdue" ? "Просрочено" : task.status === "no-date" ? "Нет срока" : "Нет владельца"
							})
						]
					}, task.id))]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex items-center gap-1.5 text-[8px] text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
						size: 10,
						className: "text-success"
					}), " Сводка сформирована · 09:00"]
				})
			]
		})]
	});
}
function TrendChart() {
	const points = demoData.overdueTrend.map((value, i) => `${30 + i * 74},${110 - value * 9}`).join(" ");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 500 145",
		className: "chart-svg",
		role: "img",
		"aria-label": "Просроченные поручения за 7 дней: 8, 7, 9, 7, 6, 6, 5",
		children: [
			[
				29,
				65,
				101
			].map((y) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "30",
				y1: y,
				x2: "474",
				y2: y,
				className: "chart-grid"
			}, y)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
				points: `30,110 ${points} 474,110`,
				className: "chart-area"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", {
				points,
				className: "chart-line"
			}),
			demoData.overdueTrend.map((value, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: 30 + i * 74,
					cy: 110 - value * 9,
					r: "3",
					className: "chart-point"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: 30 + i * 74,
					y: 110 - value * 9 - 10,
					textAnchor: "middle",
					className: "chart-date",
					children: value
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: 30 + i * 74,
					y: "133",
					textAnchor: "middle",
					className: "chart-date",
					children: demoData.trendDates[i]
				})
			] }, i))
		]
	});
}
function TaskDashboard({ onTask }) {
	const [filter, setFilter] = (0, import_react.useState)("all");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "dashboard-frame",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "panel-top",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel-brand",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListChecks, {
							size: 16,
							className: "text-primary"
						}),
						" AI Task Control ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "ml-2 text-muted-foreground font-normal",
							children: "/ Рабочее пространство"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "live-badge",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "status-dot bg-success" }), "Демо-режим"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "dashboard-nav",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "dashboard-nav-label active",
						children: "Обзор поручений"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "dashboard-nav-label",
						children: "12 октября 2026"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "dashboard-nav-label ml-auto",
						children: "Обновлено в 09:00"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "dashboard-content",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "dashboard-title-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Всё, что требует вашего внимания" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Состояние поручений на понедельник, 12 октября" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							onClick: downloadReport,
							"aria-label": "Скачать отчёт",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "export-label",
								children: "Скачать отчёт"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpis, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "analytics-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "widget-title",
							children: ["Динамика просроченных поручений ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1 text-success text-[9px] font-normal",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownRight, { size: 12 }), " −3 за неделю"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendChart, {})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "widget-title",
							children: ["Состояние поручений ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground font-normal",
								children: "37 всего"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "distribution",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "distribution-bar",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "legend",
								children: [
									{
										label: "В срок",
										value: 24,
										tone: "success"
									},
									{
										label: "Требуют внимания",
										value: 8,
										tone: "warning"
									},
									{
										label: "Просрочены",
										value: 5,
										tone: "danger"
									}
								].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "legend-line",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `legend-dot bg-${item.tone}` }), item.label] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item.value })]
								}, item.label))
							})]
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "attention-heading",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
								size: 15,
								className: "text-warning"
							}),
							"Требуют вашего внимания ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "count-badge",
								children: "3"
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "filter-group",
							children: [
								{
									value: "all",
									label: "Все вопросы"
								},
								{
									value: "overdue",
									label: "Просрочены"
								},
								{
									value: "no-date",
									label: "Без срока"
								},
								{
									value: "no-owner",
									label: "Без владельца"
								}
							].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: filter === item.value ? "soft" : "ghost",
								size: "sm",
								onClick: () => setFilter(item.value),
								"aria-pressed": filter === item.value,
								children: item.label
							}, item.value))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "task-grid",
						children: filterTasks(filter).map((task) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "task-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "task-card-top",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `status-tag ${task.status}`,
										children: task.statusLabel
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "task-id",
										children: task.id
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", { children: task.title }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
									className: "task-meta",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Ответственный" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: task.owner })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Срок" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: task.due })] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "task-comment",
									children: task.comment
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "task-recommendation",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 12 }), task.recommendation]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									size: "sm",
									className: "mt-auto w-full justify-between text-[10px]",
									onClick: () => onTask(task),
									children: ["Подробнее о поручении ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 12 })]
								})
							]
						}, task.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "dashboard-footer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
								size: 11,
								className: "text-success"
							}), " Остальные 29 поручений в работе — вмешательство не требуется"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Все данные демонстрационные и вымышленные" })]
					})
				]
			})
		]
	});
}
var sources = [
	{
		icon: Mail,
		label: "Email"
	},
	{
		icon: FileText,
		label: "Протоколы совещаний"
	},
	{
		icon: MessageSquare,
		label: "Рабочие чаты"
	},
	{
		icon: FileSpreadsheet,
		label: "Excel"
	},
	{
		icon: ListChecks,
		label: "Таск-трекеры"
	}
];
var problems = [
	{
		icon: Inbox,
		title: "Потерянные поручения",
		text: "Задача была поставлена в письме или на совещании, но не попала в контрольный список."
	},
	{
		icon: CalendarClock,
		title: "Поручения без срока",
		text: "Ответственный определён, но дата выполнения не зафиксирована."
	},
	{
		icon: CircleAlert,
		title: "Просрочки без сигнала",
		text: "Срок прошёл, но руководитель узнаёт об этом только при следующем обсуждении."
	},
	{
		icon: Clock3,
		title: "Много времени на ручной контроль",
		text: "Чтобы понять реальную ситуацию, приходится перечитывать письма, протоколы и сообщения."
	}
];
var nav = [
	{
		label: "Статистика",
		id: "problem"
	},
	{
		label: "Dashboard",
		id: "dashboard"
	},
	{
		label: "Уточнения",
		id: "anomalies"
	},
	{
		label: "Сводка",
		id: "summary"
	}
];
function Brand() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href: "#top",
		className: "brand",
		"aria-label": "AI Task Control — начало страницы",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "brand-icon",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListChecks, { size: 21 })
			}),
			"AI Task Control",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "hidden sm:inline text-[8px] font-mono font-normal text-muted-foreground border border-border rounded px-1.5 py-0.5 ml-1",
				children: "DEMO"
			})
		]
	});
}
function SectionLabel({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "section-label",
		children
	});
}
function SummaryPaper({ onReport }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "summary-paper",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "summary-paper-header",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel-brand",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListChecks, {
						size: 16,
						className: "text-primary"
					}), " Ежедневная сводка"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[9px] font-mono text-muted-foreground",
					children: "09:00"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "summary-greeting",
				children: "Доброе утро."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "summary-summary-date",
				children: "Состояние ваших поручений на 12 октября."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "summary-stats",
				children: [
					["Активных поручений", 37],
					["Просроченных", 5],
					["Без срока", 2],
					["Без ответственного", 1],
					["Новых поручений за сутки", 6],
					["Требуют вмешательства", 3]
				].map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: value })] }, label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "summary-alert",
				children: "3 вопроса требуют вашего вмешательства"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
				className: "summary-list",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono",
						children: "PROJECT_02"
					}), " — просрочка критического поручения 4 дня."] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono",
						children: "PROJECT_05"
					}), " — отсутствует ответственный."] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono",
						children: "PROJECT_07"
					}), " — срок изменялся трижды за две недели."] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "summary-clear",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCheck, {
					size: 14,
					className: "mt-0.5 shrink-0"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"Остальные ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "29 поручений" }),
					" находятся в работе и не требуют вмешательства."
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "ghost",
				size: "sm",
				className: "mt-3 w-full justify-between text-[10px] text-muted-foreground",
				onClick: onReport,
				children: ["Открыть полный отчёт ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 13 })]
			})
		]
	});
}
function Index() {
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	const [reportOpen, setReportOpen] = (0, import_react.useState)(false);
	const [selectedTask, setSelectedTask] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		id: "top",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "site-header",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell header-inner",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "header-nav",
							"aria-label": "Главная навигация",
							children: nav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "navigation",
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: `#${item.id}`,
									children: item.label
								})
							}, item.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							className: "header-demo",
							variant: "hero",
							size: "sm",
							onClick: () => setReportOpen(true),
							children: ["Посмотреть демо ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 13 })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							className: "mobile-menu-button",
							variant: "ghost",
							size: "icon",
							"aria-label": menuOpen ? "Закрыть меню" : "Открыть меню",
							"aria-expanded": menuOpen,
							onClick: () => setMenuOpen(!menuOpen),
							children: menuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
						})
					]
				}), menuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "mobile-nav",
					"aria-label": "Мобильная навигация",
					children: [nav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "navigation",
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `#${item.id}`,
							onClick: () => setMenuOpen(false),
							children: item.label
						})
					}, item.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "hero",
						className: "mt-2",
						onClick: () => {
							setReportOpen(true);
							setMenuOpen(false);
						},
						children: ["Посмотреть демо ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "hero-section",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "shell",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hero-grid",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "eyebrow",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "eyebrow-dot" }), "ИИ-помощник руководителя"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "hero-title",
									children: "Мои поручения"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "hero-copy",
									children: "AI Task Control берёт на себя контроль ваших поручений из почты, протоколов и чатов: следит за сроками и показывает вам только то, что требует вашего внимания."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "hero-actions",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "hero",
										size: "hero",
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "#dashboard",
											children: ["Посмотреть пример отчёта ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "outline",
										size: "hero",
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "#summary",
											children: ["Ежедневная сводка ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "demo-note",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
										size: 12,
										className: "shrink-0"
									}), "Все данные на странице демонстрационные и вымышленные."]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniDashboard, {})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "source-row",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "source-caption",
								children: "Поручения из привычных рабочих источников"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "source-items",
								children: sources.map(({ icon: Icon, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "source-item",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
										size: 15,
										strokeWidth: 1.5
									}), label]
								}, label))
							})]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "section",
					id: "problem",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "shell",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, { children: "01 / СТАТИСТИКА" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "section-title",
								children: "Статистика"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "problem-grid",
								children: problems.map(({ icon: Icon, title, text }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "problem-card",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "icon-box",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
												size: 18,
												strokeWidth: 1.5
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: text })
									]
								}, title))
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "section dashboard-section",
					id: "dashboard",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "shell",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "section-heading-row",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, { children: "02 / DASHBOARD" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "section-title",
									children: "Dashboards"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "section-description",
									children: "Сроки, ответственные и отклонения — собраны для вас в одном месте."
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "live-badge",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "status-dot bg-success" }), "Демонстрационный пример"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TaskDashboard, { onTask: setSelectedTask })]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "section",
					id: "anomalies",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "shell",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, { children: "03 / УТОЧНЕНИЯ" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "section-title",
								children: "Важные уточнения"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-description",
								children: "Не только просрочки, но и сигналы в ваших поручениях, которые легко пропустить."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "anomaly-grid",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
										className: "anomaly-card",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "anomaly-top",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Unplug, { size: 18 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Поручение пропало" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Было зафиксировано 14 дней назад, дальнейших обновлений нет." }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "anomaly-metric",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { size: 12 }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "14 дней" }),
													" без обновлений"
												]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
										className: "anomaly-card",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "anomaly-top",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { size: 18 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Срок постоянно переносится" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Срок менялся 4 раза." }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "anomaly-metric",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitBranch, { size: 12 }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "4 переноса" }),
													" срока"
												]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
										className: "anomaly-card",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "anomaly-top",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCheckCorner, { size: 18 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Нет подтверждения результата" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Задача отмечена как выполненная, но подтверждающий материал отсутствует." }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "anomaly-metric",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { size: 12 }), "Результат не подтверждён"]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
										className: "anomaly-card",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "anomaly-top",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitBranch, { size: 18 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Разные сроки в разных источниках" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "В источниках указаны противоречащие друг другу даты." }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "conflict-dates",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["Email", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "12 октября" })] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["Протокол", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "15 октября" })] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["Excel", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "18 октября" })] })
												]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
										className: "anomaly-card",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "anomaly-top",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessagesSquare, { size: 18 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Много обсуждений, нет решения" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Решение не зафиксировано." }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "anomaly-metric",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "12" }), " сообщений"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "anomaly-metric",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "2" }), " совещания"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "anomaly-metric",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "17" }), " дней"]
													})
												]
											})
										]
									})
								]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "section summary-section",
					id: "summary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "shell summary-layout",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, { children: "04 / СВОДКА" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "section-title",
								children: "Ежедневная сводка"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "section-description",
								children: "Коротко о состоянии ваших поручений и вопросах, которые сегодня требуют вашего решения."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
								className: "summary-quote",
								children: "Система показывает не только куда нужно вмешаться, но и куда вмешиваться не нужно."
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SummaryPaper, { onReport: () => setReportOpen(true) })]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "final-section",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "shell final-inner",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Отчет" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "AI Task Control не принимает решения за вас. Он собирает информацию о ваших поручениях, выявляет отклонения и оставляет вам только то, что требует именно вашего участия." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "final-action",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "hero",
								size: "hero",
								onClick: () => setReportOpen(true),
								children: ["Посмотреть демонстрацию ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "demo-note",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 11 }), "Без подключения корпоративных данных"]
							})]
						})]
					})
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "site-footer",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell footer-inner",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "footer-note",
						children: [
							"© 2026 AI Task Control · Демонстрация продукта",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Все данные демонстрационные и вымышленные. Реальные системы не подключены."
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: reportOpen,
				onOpenChange: setReportOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "report-dialog",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "eyebrow mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListChecks, { size: 16 }), "AI Task Control · Демо"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Управленческий отчёт" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "12 октября 2026 · Все данные демонстрационные и вымышленные." })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "report-pre",
							children: dailySummary
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "hero",
								onClick: downloadReport,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), "Скачать отчёт"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								onClick: () => {
									setReportOpen(false);
									document.getElementById("dashboard")?.scrollIntoView({ behavior: "smooth" });
								},
								children: ["Перейти к поручениям ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: selectedTask !== null,
				onOpenChange: (open) => {
					if (!open) setSelectedTask(null);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					className: "report-dialog",
					children: selectedTask && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `status-tag ${selectedTask.status} w-fit mb-2`,
								children: selectedTask.statusLabel
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
								className: "leading-relaxed pr-4",
								children: selectedTask.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [
								selectedTask.id,
								" · ",
								selectedTask.project,
								" · Демонстрационное поручение"
							] })
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "task-dialog-details",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Ответственный" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "font-mono",
										children: selectedTask.owner
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Срок" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: selectedTask.due })] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Источник поручения" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: selectedTask.source })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Что обнаружено" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: selectedTask.comment })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-accent p-4 rounded-md",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dt", {
										className: "text-primary flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 14 }), "Рекомендация"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: selectedTask.recommendation })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] text-muted-foreground",
							children: "Демонстрационные данные. Запросы исполнителям не отправляются."
						})
					] })
				})
			})
		]
	});
}
//#endregion
export { Index as component };
