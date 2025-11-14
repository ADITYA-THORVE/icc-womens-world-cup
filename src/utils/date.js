import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'

dayjs.extend(relativeTime)

export const formatMatchDate = (dateString) => {
  return dayjs(dateString).format('DD MMM YYYY')
}

export const formatDetailedDate = (dateString) => {
  return dayjs(dateString).format('dddd, MMMM D, YYYY')
}

export const formatTime = (dateString) => {
  return dayjs(dateString).format('h:mm A')
}

export const isToday = (dateString) => {
  return dayjs(dateString).isSame(dayjs(), 'day')
}

export const isFuture = (dateString) => {
  return dayjs(dateString).isAfter(dayjs())
}

export const getRelativeTime = (dateString) => {
  return dayjs(dateString).fromNow()
}

export const formatDateTime = (dateString) => {
  return dayjs(dateString).format('DD/MM/YYYY h:mm A')
}