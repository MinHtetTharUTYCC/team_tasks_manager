import { isToday, isYesterday, isThisWeek, isThisMonth, isThisYear, format, formatDistanceToNow } from "date-fns";

export function getFormattedDate(date: Date): string {
    if (isToday(date)) {
        return `Today ${format(date, 'hh:mm a')}`
    } else if (isYesterday(date)) {
        return `Yesterday at ${format(date, 'hh:mm a')}`
    } else if (isThisWeek(date)) {
        return format(date, `EEE \'at'\ hh:mm a`)
    } else if (isThisMonth(date)) {
        return format(date, `MMM d \'at'\ hh:mm a`)
    } else if (isThisYear(date)) {
        return format(date, 'MMM d');
    } else {
        //other years
        return format(date, 'MMM d, yyyy')
    }
}

export function formatDateToNow(date: Date): string {
    return formatDistanceToNow(date, { addSuffix: true });
}