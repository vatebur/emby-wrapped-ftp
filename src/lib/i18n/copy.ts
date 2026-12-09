import type { Locale } from './locale';

const plural = (n: number, word: string) => (n === 1 ? word : `${word}s`);

const en = {
	common: {
		brand: 'Wrapped',
		wrappedWord: 'Wrapped',
		yearWrapped: (year: number) => `${year} Wrapped`,
		embyWrapped: (year: number) => `Emby Wrapped ${year}`,
		presents: 'presents',
		share: 'Share',
		generating: 'Generating…',
		shareAria: 'Share this card',
		shareError: 'Could not generate image. Please try again.',
		shareMessageTitle: (year: number) => `My Emby Wrapped ${year}`,
		shareMessageText: (year: number) => `Emby Wrapped ${year}`,
		shareCaption: (user: string | null, year: number) =>
			user ? `${user} · Emby Wrapped ${year}` : `Emby Wrapped ${year}`,
		back: 'Back',
		swipeUp: 'Swipe up',
		openWrapped: 'Open my Wrapped →',
		loading: 'Loading…',
		usernameLabel: 'Emby username',
		usernamePlaceholder: 'username',
		usernameRequired: 'Please enter your username',
		userNotFound: 'User not found on this server',
		connectFailed: 'Failed to connect to server',
		communityUnavailable: 'Community statistics are unavailable.',
		plays: (n: number) => `${n} ${plural(n, 'play')}`,
		playsLabel: (n: number) => plural(n, 'play'),
		episodes: (n: number) => `${n} ${plural(n, 'episode')}`,
		episodesLabel: (n: number) => plural(n, 'episode'),
		titlesLabel: (n: number) => plural(n, 'title'),
		daysLabel: (n: number) => plural(n, 'day'),
		genresLabel: (n: number) => plural(n, 'genre'),
		moviesLabel: (n: number) => plural(n, 'movie'),
		showsLabel: (n: number) => plural(n, 'show'),
		hoursLabel: (n: number) => plural(n, 'hour'),
		viewersLabel: (n: number) => plural(n, 'viewer'),
		activeDaysLabel: (n: number) => `active ${plural(n, 'day')}`,
		storyCardsAria: 'Wrapped story cards',
		previousCard: 'Previous card',
		nextCard: 'Next card',
		storyProgress: 'Story progress',
		goToCard: (i: number) => `Go to card ${i}`,
		audioEnable: 'Tap anywhere to enable audio',
		mute: 'Mute',
		unmute: 'Unmute',
		skipTrack: 'Skip track',
		switchLanguage: 'Switch language',
		switchToEnglish: 'Switch to English',
		switchToChinese: 'Switch to Chinese'
	},
	meta: {
		landingTitle: (year: number, server: string) => `${year} Wrapped · ${server}`,
		landingDescription: (server: string, year: number) =>
			`Community viewing statistics from ${server} in ${year}.`,
		userTitle: (user: string, year: number, server: string) => `${user}'s ${year} Wrapped — ${server}`,
		userDescription: (user: string, year: number, server: string, hours: string) =>
			`${user} watched ${hours} hours on ${server} in ${year}.`,
		watchedSentence: (user: string, hours: string, plays: string, year: number) =>
			`${user} watched ${hours} hours across ${plays} plays in ${year}`,
		topLabel: (name: string) => `#1: ${name}`,
		traitLabel: (name: string) => name,
		sentenceEnd: '.'
	},
	landing: {
		entryTitle: (year: number) => `Your ${year}`,
		entryAria: (year: number) => `${year} Wrapped`,
		daysTitle: 'This year, all of us',
		daysUnit: 'days',
		playbackOnServer: 'of playback on this server',
		countsTitle: 'Films vs. episodes',
		filmCount: 'films',
		episodeCount: 'episodes',
		topShowsTitle: "Everyone's favourite series",
		topMoviesTitle: "Everyone's favourite films",
		ctaTitle: 'Your turn',
		monthlyTitle: 'Month by month'
	},
	cards: {
		intro: {
			starring: 'Starring',
			watchedPrefix: '',
			watchedSuffix: 'watched',
			yearIn: 'in'
		},
		totalTime: {
			title: 'Your year on screen',
			liveTv: (hours: string) => `+ ${hours} hours of live TV`
		},
		topContent: {
			titleShow: 'Your most-watched series',
			titleMovie: 'Your most-watched film',
			kindShow: 'series',
			kindMovie: 'film',
			episodesShort: (n: number) => `${n} eps`,
			plays: 'plays',
			shareOfViewing: 'of your viewing'
		},
		top5: {
			titleShows: 'Your top series',
			titleMovies: 'Your top films',
			episodesShort: (n: number) => ` · ${n} eps`
		},
		genres: {
			title: 'Your genres',
			topGenre: 'Top genre',
			ofViewing: 'of your viewing'
		},
		awards: {
			title: (year: number) => `Your ${year} awards`
		},
		clock: {
			title: 'When you watch',
			peak: 'Peak viewing',
			mostWatched: (name: string) => `, mostly ${name}`,
			chartAria: 'Viewing by hour of day',
			axis: ['12a', '6a', '12p', '6p', '12a'],
			lateNightSuffix: 'of viewing was after 10 PM'
		},
		dayOfWeek: {
			title: 'Your busiest day',
			busiest: 'Busiest day',
			mostWatched: (name: string) => `, mostly ${name}`,
			weekendSuffix: 'of viewing happened on weekends'
		},
		monthly: {
			title: 'Month by month',
			biggest: 'Biggest month',
			monthIn: (month: string) => ` in ${month}`,
			mostWatched: (name: string) => `, mostly ${name}`
		},
		binge: {
			title: 'Your longest binge',
			episodesOf: 'episodes of',
			watchedTotal: (duration: string) => `${duration} watched`,
			daysSuffix: 'days with 3+ episodes of one show'
		},
		firstLast: {
			title: 'First and last',
			firstPlay: 'First play',
			lastPlay: 'Last play',
			unknownTitle: 'Unknown',
			between: (n: string) => `${n} plays in between`,
			activeDays: 'active days',
			dayStreak: 'day streak'
		},
		personality: {
			title: 'Your watching personality',
			ring: (server: string, year: number) => `Watching personality · ${server} · ${year} · `,
			topPrefix: 'Top',
			topSuffix: 'of the server',
			othersSuffix: (n: number) => ` · you and ${n} ${n === 1 ? 'other' : 'others'} here`
		},
		twin: {
			title: 'Your viewing twin',
			closest: 'Closest to how you watch',
			match: 'match',
			bothWatched: 'You both watched'
		},
		blindSpots: {
			title: 'Watchlist blind spots',
			kicker: (server: string) => `Already on ${server}, unwatched`,
			next: (n: number) => `Your next ${n}`,
			series: 'Series',
			film: 'Film'
		},
		finale: {
			title: 'End credits',
			starring: 'Starring',
			roles: {
				series: 'Series',
				films: 'Films',
				featuring: 'Featuring',
				directedBy: 'Directed by',
				genres: 'Genres'
			},
			wrappedLabel: 'Wrapped'
		}
	},
	awards: {
		rewatch: { category: 'Most rewatched', subtitle: (duration: string) => `${duration} total` },
		actor: {
			category: 'Most-watched actor',
			subtitle: (titles: number) => `on screen across ${titles} ${plural(titles, 'title')}`
		},
		director: {
			category: 'Most-watched director',
			subtitle: (titles: number) => `behind the camera on ${titles} ${plural(titles, 'title')}`
		},
		hiddenGem: {
			category: 'Highest-rated title',
			subtitle: (duration: string) => `${duration} watched`
		},
		guilty: {
			category: 'Guilty pleasure',
			subtitle: (duration: string) => `the lowest-rated thing you watched, for ${duration}`
		},
		comfort: { category: 'Comfort watch', subtitle: 'different days you came back to it' },
		late: { category: 'After-midnight pick', subtitle: 'watched between midnight and 5 AM' },
		fresh: {
			category: 'Right on time',
			value: (gap: number) => (gap === 0 ? 'Day 1' : `Day ${gap + 1}`),
			subtitle: (gap: number) =>
				gap === 0
					? 'watched the day it came out'
					: gap === 1
						? 'watched the day after it came out'
						: `watched ${gap} days after it came out`
		},
		oldest: {
			category: 'Time traveller',
			subtitle: (years: number) => `the oldest thing you watched: ${years} years old`
		},
		epic: { category: 'Longest film', subtitle: 'and you saw it through' },
		once: { category: 'One and done', value: '1 ep', subtitle: 'you tried it once and never went back' },
		decade: { category: 'Most-watched decade', subtitle: 'of total viewing' }
	},
	traits: {
		night: { name: 'The Night Owl', line: 'The screen stays on long after the house goes dark.', label: 'Late nights' },
		early: { name: 'The Early Bird', line: 'Watching before most people have had coffee.', label: 'Mornings' },
		weekend: { name: 'The Weekend Warrior', line: 'Weekdays are for living. Weekends are for watching.', label: 'Weekends' },
		film: { name: 'The Cinephile', line: 'Feature-length or nothing.', label: 'Films' },
		binge: { name: 'The Binger', line: '"Next episode" was never really a question.', label: 'Bingeing' },
		variety: { name: 'The Explorer', line: 'Always onto the next new thing.', label: 'Variety' },
		devotion: { name: 'The Devotee', line: 'You found your show and you stayed.', label: 'Devotion' }
	},
	traitStat: {
		night: (pct: string) => `${pct} of your watching was after 10 PM`,
		early: (pct: string) => `${pct} of your watching was before noon`,
		weekend: (pct: string) => `${pct} of your watching was on weekends`,
		film: (pct: string) => `${pct} of your time went to films`,
		binge: (average: string) => `${average} episodes of a show, on an average series day`,
		variety: (n: number) => `${n} different titles this year`,
		devotion: (pct: string, top: string | null) => `${pct} of your time went to ${top ?? 'one title'}`
	},
	decadeLabel: (label: string) => label,
	blindSpot: {
		tags: {
			twin: 'Twin pick',
			director: 'Director match',
			cast: 'Cast match',
			taste: 'Taste match',
			server: 'Server hit',
			topRated: 'Top rated',
			onServer: 'On your server'
		},
		twinPick: (name: string, hours: number) => `Your twin ${name} spent ${hours}h on this`,
		twinFavorite: (name: string) => `A favorite of your twin ${name}`,
		directedBy: (name: string) => `Directed by ${name}`,
		stars: (name: string) => `Stars ${name}`,
		lovedBy: (n: number) => `Loved by ${n} viewers with your taste`,
		hitWith: (name: string, pct: number) => `Hit with ${name} (${pct}% match)`,
		watchedByGenre: (n: number, server: string, genre: string) =>
			`Watched by ${n} on ${server} · ${genre}`,
		watchedBy: (n: number, server: string) => `Watched by ${n} viewers on ${server}`,
		inLibrary: (rating: string, genre: string) => `${rating} ${genre.toLowerCase()} sitting in your library`,
		ratedPick: (rating: string, server: string) => `${rating} rated pick on ${server}`,
		topGenrePick: (genre: string, server: string) => `Top ${genre.toLowerCase()} pick on ${server}`,
		waiting: (server: string) => `Waiting on ${server}`
	},
	error: {
		notFound: 'Page or user not found',
		loadFailed: 'Unable to load the page right now',
		home: 'Back home'
	}
};

export type Copy = typeof en;

const zh: Copy = {
	common: {
		brand: '年度观影报告',
		wrappedWord: '年度观影报告',
		yearWrapped: (year) => `${year} 年度观影报告`,
		embyWrapped: (year) => `Emby ${year} 年度观影报告`,
		presents: '出品',
		share: '分享',
		generating: '正在生成…',
		shareAria: '分享这张卡片',
		shareError: '无法生成图片，请重试。',
		shareMessageTitle: (year) => `我的 Emby ${year} 年度观影报告`,
		shareMessageText: (year) => `Emby ${year} 年度观影报告`,
		shareCaption: (user, year) =>
			user ? `${user} · Emby ${year} 年度观影报告` : `Emby ${year} 年度观影报告`,
		back: '返回',
		swipeUp: '向上滑动继续',
		openWrapped: '查看我的年度报告 →',
		loading: '正在加载…',
		usernameLabel: 'Emby 用户名',
		usernamePlaceholder: '请输入用户名',
		usernameRequired: '请输入用户名',
		userNotFound: '此服务器上没有找到该用户',
		connectFailed: '无法连接到服务器',
		communityUnavailable: '暂时无法获取全站统计。',
		plays: (n) => `${n} 次播放`,
		playsLabel: () => '次播放',
		episodes: (n) => `${n} 集`,
		episodesLabel: () => '集',
		titlesLabel: () => '部作品',
		daysLabel: () => '天',
		genresLabel: () => '种类型',
		moviesLabel: () => '部电影',
		showsLabel: () => '部剧集',
		hoursLabel: () => '小时',
		viewersLabel: () => '位观众',
		activeDaysLabel: () => '天有观影',
		storyCardsAria: '年度观影报告卡片',
		previousCard: '上一张卡片',
		nextCard: '下一张卡片',
		storyProgress: '报告进度',
		goToCard: (i) => `查看第 ${i} 张卡片`,
		audioEnable: '点击任意位置开启音乐',
		mute: '静音',
		unmute: '取消静音',
		skipTrack: '下一首',
		switchLanguage: '切换语言',
		switchToEnglish: '切换到英文',
		switchToChinese: '切换到中文'
	},
	meta: {
		landingTitle: (year, server) => `${year} 年度观影报告 · ${server}`,
		landingDescription: (server, year) => `${server} 的 ${year} 年度观影统计。`,
		userTitle: (user, year, server) => `${user} 的 ${year} 年度观影报告 · ${server}`,
		userDescription: (user, year, server, hours) =>
			`${user} 在 ${year} 年于 ${server} 观看了 ${hours} 小时。`,
		watchedSentence: (user, hours, plays, year) =>
			`${user} 在 ${year} 年观看了 ${hours} 小时，共 ${plays} 次播放`,
		topLabel: (name) => `第一名：${name}`,
		traitLabel: (name) => `人格：${name}`,
		sentenceEnd: '。'
	},
	landing: {
		entryTitle: (year) => `我的 ${year}`,
		entryAria: (year) => `${year} 年度观影报告`,
		daysTitle: '这一年，我们一起看过',
		daysUnit: '天',
		playbackOnServer: '全站累计播放时长',
		countsTitle: '电影与剧集',
		filmCount: '次电影播放',
		episodeCount: '次剧集播放',
		topShowsTitle: '全站热门剧集',
		topMoviesTitle: '全站热门电影',
		ctaTitle: '轮到你了',
		monthlyTitle: '逐月观影记录'
	},
	cards: {
		intro: {
			starring: '领衔主演',
			watchedPrefix: '观看 ',
			watchedSuffix: '',
			yearIn: '年度观影报告'
		},
		totalTime: {
			title: '你的年度观影时长',
			liveTv: (hours) => `+ ${hours} 小时电视直播`
		},
		topContent: {
			titleShow: '你看得最多的剧集',
			titleMovie: '你看得最多的电影',
			kindShow: '剧集',
			kindMovie: '电影',
			episodesShort: (n) => `${n} 集`,
			plays: '次播放',
			shareOfViewing: '占总观影时长'
		},
		top5: {
			titleShows: '你的剧集榜单',
			titleMovies: '你的电影榜单',
			episodesShort: (n) => ` · ${n} 集`
		},
		genres: {
			title: '你的观影类型',
			topGenre: '最常看的类型',
			ofViewing: '的观影时长'
		},
		awards: {
			title: (year) => `${year} 年度观影奖项`
		},
		clock: {
			title: '你的观影时段',
			peak: '观影高峰',
			mostWatched: (name) => ` · 最常看《${name}》`,
			chartAria: '按小时统计观影时长',
			axis: ['00:00', '06:00', '12:00', '18:00', '24:00'],
			lateNightSuffix: '的观影时间在深夜（22:00–03:00）'
		},
		dayOfWeek: {
			title: '最爱周几看',
			busiest: '观影最多的一天',
			mostWatched: (name) => ` · 最常看《${name}》`,
			weekendSuffix: '的观影时间在周末'
		},
		monthly: {
			title: '逐月观影记录',
			biggest: '观影最多的月份',
			monthIn: () => '',
			mostWatched: (name) => ` · 最常看《${name}》`
		},
		binge: {
			title: '最长追剧纪录',
			episodesOf: '集连看',
			watchedTotal: (duration) => `共看了 ${duration}`,
			daysSuffix: '天单日同一部剧看了至少 3 集'
		},
		firstLast: {
			title: '从第一部到最后一部',
			firstPlay: '第一次播放',
			lastPlay: '最后一次播放',
			unknownTitle: '未知作品',
			between: (n) => `期间还播放了 ${n} 次`,
			activeDays: '观影天数',
			dayStreak: '最长连续观影天数'
		},
		personality: {
			title: '你的观影人格',
			ring: (server, year) => `观影人格 · ${server} · ${year} · `,
			topPrefix: '全站前',
			topSuffix: '',
			othersSuffix: (n) => ` · 还有 ${n} 位观众和你同类型`
		},
		twin: {
			title: '你的观影搭子',
			closest: '和你观影口味最相近的人',
			match: '相似度',
			bothWatched: '你们都看过'
		},
		blindSpots: {
			title: '片单遗珠',
			kicker: (server) => `${server} 上有、你还没看的`,
			next: (n) => `接下来看这 ${n} 部`,
			series: '剧集',
			film: '电影'
		},
		finale: {
			title: '片尾字幕',
			starring: '领衔主演',
			roles: {
				series: '剧集',
				films: '电影',
				featuring: '参演',
				directedBy: '导演',
				genres: '类型'
			},
			wrappedLabel: '年度观影报告'
		}
	},
	awards: {
		rewatch: { category: '重温最多', subtitle: (duration) => `累计观看 ${duration}` },
		actor: {
			category: '最常看的演员',
			subtitle: (titles) => `出演了你看过的 ${titles} 部作品`
		},
		director: {
			category: '最常看的导演',
			subtitle: (titles) => `执导了你看过的 ${titles} 部作品`
		},
		hiddenGem: {
			category: '最高评分作品',
			subtitle: (duration) => `观看了 ${duration}`
		},
		guilty: {
			category: '低分也爱看',
			subtitle: (duration) => `你看过的最低分作品，共观看 ${duration}`
		},
		comfort: { category: '反复相伴的剧集', subtitle: '个不同的日子里都看了这部剧' },
		late: { category: '午夜观影之选', subtitle: '观看时段为凌晨 0 点至 5 点' },
		fresh: {
			category: '追新达人',
			value: (gap) => `第 ${gap + 1} 天`,
			subtitle: (gap) => (gap === 0 ? '首播当天就看了' : `首播后 ${gap} 天观看`)
		},
		oldest: {
			category: '时光旅行者',
			subtitle: (years) => `你看过的最早作品，距今 ${years} 年`
		},
		epic: { category: '片长最长的电影', subtitle: '从开场看到片尾' },
		once: { category: '浅尝一集', value: '1 集', subtitle: '只看了一集就没再继续' },
		decade: { category: '最常看的作品年代', subtitle: '占总观影时长' }
	},
	traits: {
		night: { name: '深夜观影人', line: '夜深人静，你的屏幕还亮着。', label: '深夜观影' },
		early: { name: '晨间观影人', line: '许多人还没喝上第一杯咖啡，你已经开看了。', label: '上午观影' },
		weekend: { name: '周末观影派', line: '周末到了，该把时间留给喜欢的片子了。', label: '周末观影' },
		film: { name: '电影发烧友', line: '一部好电影，就是你的理想片单。', label: '电影偏好' },
		binge: { name: '连集追剧达人', line: '看完这一集，下一集自然也不能错过。', label: '连集追剧' },
		variety: { name: '片单探索家', line: '你的片单里总有新发现。', label: '探索新片' },
		devotion: { name: '忠实观众', line: '遇到喜欢的作品，你愿意花时间慢慢看。', label: '专注一部' }
	},
	traitStat: {
		night: (pct) => `${pct} 的观影时长在深夜（22:00–04:00）`,
		early: (pct) => `${pct} 的观影时长在上午（05:00–12:00）`,
		weekend: (pct) => `${pct} 的观影时长在周末`,
		film: (pct) => `${pct} 的观影时长献给了电影`,
		binge: (average) => `追剧时，平均一天看同一部剧 ${average} 集`,
		variety: (n) => `今年看了 ${n} 部不同的作品`,
		devotion: (pct, top) => `${pct} 的观影时长献给了${top ? `《${top}》` : '同一部作品'}`
	},
	decadeLabel: (label) => label.replace(/s$/, ' 年代'),
	blindSpot: {
		tags: {
			twin: '观影搭子推荐',
			director: '导演作品',
			cast: '演员作品',
			taste: '口味相投',
			server: '全站热门',
			topRated: '高分佳作',
			onServer: '服务器内作品'
		},
		twinPick: (name, hours) => `你的观影搭子 ${name} 看了 ${hours} 小时`,
		twinFavorite: (name) => `${name} 的最爱之一`,
		directedBy: (name) => `导演：${name}`,
		stars: (name) => `主演：${name}`,
		lovedBy: (n) => `${n} 位与你口味相近的观众都喜欢`,
		hitWith: (name, pct) => `${name} 也喜欢（${pct}% 相似）`,
		watchedByGenre: (n, server, genre) => `${server} 上有 ${n} 人看过 · ${genre}`,
		watchedBy: (n, server) => `${n} 位观众在 ${server} 看过`,
		inLibrary: (rating, genre) => `你的片库里还有 ${rating} 的${genre}`,
		ratedPick: (rating, server) => `${server} 上评分 ${rating}`,
		topGenrePick: (genre, server) => `${server} 上的${genre}佳作`,
		waiting: (server) => `在 ${server} 等你发现`
	},
	error: {
		notFound: '找不到该页面或用户',
		loadFailed: '暂时无法加载页面',
		home: '返回首页'
	}
};

const COPIES: Record<Locale, Copy> = { en, zh };

export function copyFor(locale: Locale): Copy {
	return COPIES[locale] ?? en;
}
