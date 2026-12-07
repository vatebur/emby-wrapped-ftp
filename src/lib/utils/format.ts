/**
 * Format minutes into human-readable duration
 */
export function formatDuration(minutes: number): { days: number; hours: number; minutes: number; formatted: string } {
    const days = Math.floor(minutes / 1440);
    const hours = Math.floor((minutes % 1440) / 60);
    const mins = Math.round(minutes % 60);

    let formatted = '';
    if (days > 0) {
        formatted = `${days} 天`;
        if (hours > 0) formatted += ` ${hours} 小时`;
    } else if (hours > 0) {
        formatted = `${hours} 小时`;
        if (mins > 0) formatted += ` ${mins} 分钟`;
    } else {
        formatted = `${mins} 分钟`;
    }

    return { days, hours, minutes: mins, formatted };
}

/**
 * Format large numbers with commas
 */
export function formatNumber(n: number): string {
    return n.toLocaleString('zh-CN');
}

/**
 * Get a concrete comparison for watch time
 */
export function getTimeComparison(minutes: number): string {
    const hours = minutes / 60;

    if (minutes >= 10000) {
        const friendsCount = Math.floor(hours / 80);
        const lotrCount = Math.floor(minutes / 726);
        const crossCountry = Math.floor(hours / 41);
        if (friendsCount > 0) return `Equivalent to watching all of Friends ${friendsCount} time${friendsCount === 1 ? '' : 's'}.`;
        if (lotrCount > 0) return `Equivalent to watching the Lord of the Rings Extended Edition ${lotrCount} time${lotrCount === 1 ? '' : 's'}.`;
        return `Equivalent to ${crossCountry} nonstop drives from New York to Los Angeles.`;
    }

    if (minutes >= 5000) {
        const marathons = Math.floor(hours / 4.5);
        const nycTokyoFlights = Math.floor(hours / 14);
        if (marathons > 0) return `Equivalent to running ${marathons} marathons.`;
        if (nycTokyoFlights > 0) return `Equivalent to ${nycTokyoFlights} flights from New York to Tokyo.`;
    }

    if (minutes >= 2000) {
        const workWeeks = Math.floor(hours / 40);
        const roadTrips = Math.floor(hours / 12);
        if (workWeeks > 0) return `Equivalent to ${workWeeks} full-time workweek${workWeeks === 1 ? '' : 's'}.`;
        if (roadTrips > 0) return `Equivalent to ${roadTrips} twelve-hour road trips.`;
    }

    if (minutes >= 1000) {
        const workDays = Math.floor(hours / 8);
        const harryPotter = Math.floor(minutes / 1179);
        if (harryPotter > 0) return `Equivalent to watching the Harry Potter series ${harryPotter} time${harryPotter === 1 ? '' : 's'}.`;
        if (workDays > 0) return `Equivalent to ${workDays} full workday${workDays === 1 ? '' : 's'} of viewing.`;
    }

    if (minutes >= 500) {
        const movies = Math.floor(minutes / 120);
        return `Roughly ${movies} feature films.`;
    }

    const sitcomEpisodes = Math.max(1, Math.floor(minutes / 22));
    return `Roughly ${sitcomEpisodes} sitcom episodes.`;
}

/**
 * Get hour label (24-hour format)
 */
export function formatHour(hour: number): string {
    return `${String(hour).padStart(2, '0')}:00`;
}

/**
 * Get day name
 */
export function formatDay(day: number): string {
    return `星期${formatDayShort(day)}`;
}

/**
 * Get short day name
 */
export function formatDayShort(day: number): string {
    const days = ['日', '一', '二', '三', '四', '五', '六'];
    return days[day];
}

/**
 * Get month name
 */
export function formatMonth(month: number): string {
    return `${month + 1} 月`;
}

/**
 * Format date nicely
 */
export function formatDate(dateStr: string): string {
    const date = /^\d{4}-\d{2}-\d{2}$/.test(dateStr) ? new Date(`${dateStr}T00:00:00`) : new Date(dateStr);
    return date.toLocaleDateString('zh-CN', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    });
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

/** Show minutes for viewing totals under an hour. */
export function hoursOrMinutes(minutes: number): { value: number; unit: string } {
    if (minutes < 60) {
        return { value: Math.round(minutes), unit: '分钟' };
    }
    return { value: Math.round(minutes / 60), unit: '小时' };
}

/** Rounded duration for compact labels. */
export function shortDuration(minutes: number, space = true): string {
    const { value, unit } = hoursOrMinutes(minutes);
    return space ? `${value} ${unit}` : `${value}${unit === '小时' ? '时' : '分'}`;
}

/** Duration with both hours and minutes when needed. */
export function hoursMinutes(minutes: number): string {
    const m = Math.round(minutes);
    if (m < 60) return `${m} 分钟`;
    return `${Math.floor(m / 60)} 小时${m % 60 ? ` ${m % 60} 分钟` : ''}`;
}

const GENRE_NAMES = new Map(Object.entries({
    action: '动作', adventure: '冒险', animation: '动画', comedy: '喜剧', crime: '犯罪',
    documentary: '纪录片', drama: '剧情', family: '家庭', fantasy: '奇幻', history: '历史',
    horror: '恐怖', music: '音乐', musical: '歌舞', mystery: '悬疑', politics: '政治',
    reality: '真人秀', romance: '爱情', 'sci-fi': '科幻', 'science fiction': '科幻',
    talk: '访谈', 'game show': '游戏节目', thriller: '惊悚', war: '战争',
    western: '西部', sport: '体育', sports: '体育'
}));

export function formatGenre(name: string): string {
    return GENRE_NAMES.get(name.trim().toLowerCase()) ?? name;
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
