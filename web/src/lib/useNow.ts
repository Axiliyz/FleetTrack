import { useEffect, useState } from 'react'

// Текущее время для длительностей «ещё в пути»: тикает раз в минуту, а рендер остаётся чистым
export function useNow(intervalMs = 60_000): number {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs)
    return () => clearInterval(id)
  }, [intervalMs])
  return now
}
