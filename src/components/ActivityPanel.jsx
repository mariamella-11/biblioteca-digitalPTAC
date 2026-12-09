import { useEffect, useState } from 'react'
import { Card, CardContent } from './ui/card'
import { eventBus } from '../lib/eventBus'

function ActivityPanel() {
  const [activities, setActivities] = useState([])

  useEffect(() => {
    const unsubscribe = eventBus.subscribe('activity', (activity) => {
      setActivities((currentActivities) =>
        [activity, ...currentActivities].slice(0, 5)
      )
    })

    return unsubscribe
  }, [])

  return (
    <section className="bg-white dark:bg-slate-900 rounded-xl p-5 shadow-sm">
      <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-4">
        Últimas atividades
      </h2>

      {activities.length === 0 ? (
        <p className="text-sm text-slate-500 dark:text-slate-300">
          Nenhuma atividade registrada ainda.
        </p>
      ) : (
        <div className="space-y-3">
          {activities.map((activity) => (
            <Card key={activity.id}>
              <CardContent className="p-3">
                <p className="text-sm text-slate-700 dark:text-slate-200">
                  {activity.message}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  )
}

export default ActivityPanel
