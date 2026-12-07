
import { useEffect, useState } from "react";
import { subscribe } from "../lib/eventBus";

function ActivityPanel() {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    const unsubscribe = subscribe((activity) => {
      setActivities((current) => [
        activity,
        ...current,
      ].slice(0, 5));
    });

    return unsubscribe;
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-5 py-6">
      <div className="bg-white border border-[#efc2d1] rounded-2xl p-5 dark:bg-[#3b2632] dark:border-[#684052] transition-colors duration-300">
        <h2 className="text-xl font-serif font-bold text-[#a64c69] mb-4 dark:text-[#f8dce5]">
          ♡ Atividades recentes
        </h2>

        {activities.length === 0 ? (
          <p className="text-sm text-[#966477] dark:text-[#d9b6c5]">
            Nenhuma atividade registrada ainda.
          </p>
        ) : (
          <ul className="space-y-3">
            {activities.map((activity) => (
              <li
                key={activity.id}
                className="text-sm text-[#754357] border-b border-[#f3dce4] pb-2 dark:text-[#f8dce5] dark:border-[#684052]"
              >
                {activity.message}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default ActivityPanel;
