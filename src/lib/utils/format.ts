import type { Locale } from '$lib/i18n/locale';

const localeTag = (locale: Locale) => (locale === 'zh' ? 'zh-CN' : 'en-US');

export function plural(n: number, word: string): string {
    return n === 1 ? word : `${word}s`;
}

/**
 * Format minutes into human-readable duration
 */
export function formatDuration(
    minutes: number,
    locale: Locale = 'en'
): { days: number; hours: number; minutes: number; formatted: string } {
    const total = Math.max(0, Math.round(minutes));
    const days = Math.floor(total / 1440);
    const hours = Math.floor((total % 1440) / 60);
    const mins = total % 60;

    let formatted = '';
    if (locale === 'zh') {
        if (days > 0) {
            formatted = `${days} 天`;
            if (hours > 0) formatted += ` ${hours} 小时`;
        } else if (hours > 0) {
            formatted = `${hours} 小时`;
            if (mins > 0) formatted += ` ${mins} 分钟`;
        } else {
            formatted = `${mins} 分钟`;
        }
    } else if (days > 0) {
        formatted = `${days} ${plural(days, 'day')}`;
        if (hours > 0) formatted += `, ${hours} ${plural(hours, 'hour')}`;
    } else if (hours > 0) {
        formatted = `${hours} ${plural(hours, 'hour')}`;
        if (mins > 0) formatted += `, ${mins} min`;
    } else {
        formatted = `${mins} ${plural(mins, 'minute')}`;
    }

    return { days, hours, minutes: mins, formatted };
}

/**
 * Format large numbers with commas
 */
export function formatNumber(n: number, locale: Locale = 'en'): string {
    return n.toLocaleString(localeTag(locale));
}

/**
 * Get a concrete comparison for watch time
 */
export function getTimeComparison(minutes: number, locale: Locale = 'en'): string {
    const hours = minutes / 60;
    const zh = locale === 'zh';

    if (minutes >= 10000) {
        const friendsCount = Math.floor(hours / 80);
        const lotrCount = Math.floor(minutes / 726);
        const crossCountry = Math.floor(hours / 41);
        if (friendsCount > 0)
            return zh
                ? `相当于把《老友记》完整看了 ${friendsCount} 遍。`
                : `Equivalent to watching all of Friends ${friendsCount} time${friendsCount === 1 ? '' : 's'}.`;
        if (lotrCount > 0)
            return zh
                ? `相当于把《指环王》加长版看了 ${lotrCount} 遍。`
                : `Equivalent to watching the Lord of the Rings Extended Edition ${lotrCount} time${lotrCount === 1 ? '' : 's'}.`;
        return zh
            ? `相当于从纽约到洛杉矶自驾 ${crossCountry} 趟。`
            : `Equivalent to ${crossCountry} nonstop drives from New York to Los Angeles.`;
    }

    if (minutes >= 5000) {
        const marathons = Math.floor(hours / 4.5);
        const nycTokyoFlights = Math.floor(hours / 14);
        if (marathons > 0) return zh ? `相当于跑了 ${marathons} 场马拉松。` : `Equivalent to running ${marathons} marathons.`;
        if (nycTokyoFlights > 0)
            return zh ? `相当于 ${nycTokyoFlights} 趟从纽约到东京的航班。` : `Equivalent to ${nycTokyoFlights} flights from New York to Tokyo.`;
    }

    if (minutes >= 2000) {
        const workWeeks = Math.floor(hours / 40);
        const roadTrips = Math.floor(hours / 12);
        if (workWeeks > 0)
            return zh
                ? `相当于 ${workWeeks} 个全职工作周。`
                : `Equivalent to ${workWeeks} full-time workweek${workWeeks === 1 ? '' : 's'}.`;
        if (roadTrips > 0)
            return zh ? `相当于 ${roadTrips} 次十二小时公路旅行。` : `Equivalent to ${roadTrips} twelve-hour road trips.`;
    }

    if (minutes >= 1000) {
        const workDays = Math.floor(hours / 8);
        const harryPotter = Math.floor(minutes / 1179);
        if (harryPotter > 0)
            return zh
                ? `相当于把《哈利·波特》系列看了 ${harryPotter} 遍。`
                : `Equivalent to watching the Harry Potter series ${harryPotter} time${harryPotter === 1 ? '' : 's'}.`;
        if (workDays > 0)
            return zh
                ? `相当于 ${workDays} 个完整工作日的观影量。`
                : `Equivalent to ${workDays} full workday${workDays === 1 ? '' : 's'} of viewing.`;
    }

    if (minutes >= 500) {
        const movies = Math.floor(minutes / 120);
        return zh ? `大约 ${movies} 部电影长片。` : `Roughly ${movies} feature films.`;
    }

    const sitcomEpisodes = Math.max(1, Math.floor(minutes / 22));
    return zh ? `大约 ${sitcomEpisodes} 集情景喜剧。` : `Roughly ${sitcomEpisodes} sitcom episodes.`;
}

/** "8 PM" in English, "20:00" in Chinese. */
export function formatHour(hour: number, locale: Locale = 'en'): string {
    if (locale === 'zh') return `${String(hour).padStart(2, '0')}:00`;
    if (hour === 0) return '12 AM';
    if (hour === 12) return '12 PM';
    if (hour < 12) return `${hour} AM`;
    return `${hour - 12} PM`;
}

/** "8–10 PM" when both ends share a meridiem, else "11 PM–1 AM"; 24-hour in Chinese. */
export function formatHourWindow(start: number, end: number, locale: Locale = 'en'): string {
    if (locale === 'zh') {
        return `${String(start).padStart(2, '0')}:00–${String(end).padStart(2, '0')}:00`;
    }
    const [startNum, startMer] = formatHour(start, locale).split(' ');
    const [endNum, endMer] = formatHour(end, locale).split(' ');
    return startMer === endMer ? `${startNum}–${endNum} ${endMer}` : `${startNum} ${startMer}–${endNum} ${endMer}`;
}

/**
 * Get day name
 */
export function formatDay(day: number, locale: Locale = 'en'): string {
    if (locale === 'zh') return `星期${formatDayShort(day, locale)}`;
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[day];
}

/**
 * Get short day name
 */
export function formatDayShort(day: number, locale: Locale = 'en'): string {
    if (locale === 'zh') return ['日', '一', '二', '三', '四', '五', '六'][day];
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return days[day];
}

/** A single character for tight chart axes: "S" in English, the character itself in Chinese. */
export function formatDayInitial(day: number, locale: Locale = 'en'): string {
    return locale === 'zh' ? formatDayShort(day, locale) : formatDayShort(day, locale).charAt(0);
}

/**
 * Get month name
 */
export function formatMonth(month: number, locale: Locale = 'en'): string {
    if (locale === 'zh') return `${month + 1} 月`;
    const months = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];
    return months[month];
}

/**
 * Get short month name
 */
export function formatMonthShort(month: number, locale: Locale = 'en'): string {
    if (locale === 'zh') return `${month + 1} 月`;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months[month];
}

/**
 * Format date nicely
 */
export function formatDate(dateStr: string, locale: Locale = 'en'): string {
    const options: Intl.DateTimeFormatOptions = { month: 'long', day: 'numeric', year: 'numeric' };
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
        const [y, m, d] = dateStr.split('-').map(Number);
        return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(localeTag(locale), {
            ...options,
            timeZone: 'UTC'
        });
    }
    return new Date(dateStr).toLocaleDateString(localeTag(locale), options);
}

/**
 * Esoteric unicode decorators
 */
export const UNICODE = {
    diamond: '◈',
    diamondEmpty: '◇',
    star: '⁂',
    dots: '∴',
    therefore: '∵',
    bullet: '⋄',
    triangleUp: '△',
    triangleDown: '▽',
    sparkle: '✧',
    asterism: '⁂',
    sunWithRays: '⊹',
    circle: '○',
    circleFilled: '●',
    halfMoonLeft: '◐',
    halfMoonRight: '◑',
    square: '□',
    squareFilled: '■',
    arrow: '→',
    arrowDouble: '⇒',
    separator: '·',
    dash: '—',
    music: '♪',
    musicDouble: '♫',
    heart: '♡',
    heartFilled: '♥',
    infinity: '∞',
    wave: '∿'
} as const;

/** Whole hours, or minutes when under an hour, so light viewers don't see "0 hours" or "1 hours". */
export function hoursOrMinutes(minutes: number, locale: Locale = 'en'): { value: number; unit: string } {
    const m = Math.max(0, Math.round(minutes));
    if (locale === 'zh') {
        return m < 60 ? { value: m, unit: '分钟' } : { value: Math.round(m / 60), unit: '小时' };
    }
    if (m < 60) {
        return { value: m, unit: plural(m, 'minute') };
    }
    const h = Math.round(m / 60);
    return { value: h, unit: plural(h, 'hour') };
}

/** "41m" / "3h" in English; "41 分钟" / "3 小时" (or tight "41分" / "3时") in Chinese. */
export function shortDuration(minutes: number, locale: Locale = 'en', compact = false): string {
    const m = Math.max(0, Math.round(minutes));
    if (locale === 'zh') {
        if (m < 60) return compact ? `${m}分` : `${m} 分钟`;
        const h = Math.round(m / 60);
        return compact ? `${h}时` : `${h} 小时`;
    }
    return m < 60 ? `${m}m` : `${Math.round(m / 60)}h`;
}

/** "41m" / "1h 43m" in English; "41 分钟" / "1 小时 43 分钟" in Chinese. */
export function hoursMinutes(minutes: number, locale: Locale = 'en'): string {
    const m = Math.max(0, Math.round(minutes));
    if (locale === 'zh') {
        if (m < 60) return `${m} 分钟`;
        return `${Math.floor(m / 60)} 小时${m % 60 ? ` ${m % 60} 分钟` : ''}`;
    }
    if (m < 60) return `${m}m`;
    return `${Math.floor(m / 60)}h${m % 60 ? ` ${m % 60}m` : ''}`;
}

const GENRE_NAMES_ZH = new Map(
    Object.entries({
        action: '动作',
        'action & adventure': '动作冒险',
        adventure: '冒险',
        animation: '动画',
        comedy: '喜剧',
        crime: '犯罪',
        documentary: '纪录片',
        drama: '剧情',
        family: '家庭',
        fantasy: '奇幻',
        history: '历史',
        horror: '恐怖',
        music: '音乐',
        musical: '歌舞',
        mystery: '悬疑',
        politics: '政治',
        reality: '真人秀',
        romance: '爱情',
        'sci-fi': '科幻',
        'science fiction': '科幻',
        'sci-fi & fantasy': '科幻奇幻',
        talk: '访谈',
        'game show': '游戏节目',
        thriller: '惊悚',
        war: '战争',
        'war & politics': '战争与政治',
        western: '西部',
        sport: '体育',
        sports: '体育',
        kids: '儿童',
        news: '新闻',
        soap: '肥皂剧',
        short: '短片',
        'tv movie': '电视电影'
    })
);

export function formatGenre(name: string, locale: Locale = 'en'): string {
    if (locale !== 'zh') return name;
    return GENRE_NAMES_ZH.get(name.trim().toLowerCase()) ?? name;
}

/**
 * Characters per line when a headline may wrap to at most 3 lines; feed it to
 * CSS as --chars to size condensed type to the column instead of the viewport.
 */
export function headlineChars(text: string): number {
    const wide = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/gu;
    const n = Math.max(text.replace(wide, 'xx').length, 5);
    const lines = n <= 11 ? 1 : n <= 24 ? 2 : 3;
    const longestWord = Math.max(...text.replace(wide, ' ').split(/\s+/).map(w => w.length));
    return Math.max(Math.ceil(n / lines), longestWord, 5);
}
