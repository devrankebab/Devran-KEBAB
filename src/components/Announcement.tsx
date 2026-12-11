import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  Info,
  Megaphone,
  Clock,
  CheckCircle
} from 'lucide-react';

import { getActiveAnnouncement } from '../config/announcements';
import { exceptionalClosures, TIME_ZONE } from '../config/openingHours';

const Announcement: React.FC = () => {

  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const today = new Intl.DateTimeFormat('fr-CA', {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(now);

  const activeClosure = exceptionalClosures.find(
    closure =>
      today >= closure.startDate &&
      today <= closure.endDate
  );

  const formatDate = (date: string) => {
    return new Intl.DateTimeFormat('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC'
    }).format(new Date(`${date}T12:00:00Z`));
  };

  const announcement = activeClosure
    ? {
        type: 'closure' as const,
        title: 'Fermeture exceptionnelle',
        message:
          activeClosure.startDate === activeClosure.endDate
            ? `Nous sommes exceptionnellement fermés le ${formatDate(activeClosure.startDate)}. ${activeClosure.reason}`
            : `Nous sommes exceptionnellement fermés du ${formatDate(activeClosure.startDate)} au ${formatDate(activeClosure.endDate)} inclus. ${activeClosure.reason}`
      }
    : getActiveAnnouncement(now);

  if (!announcement) {
    return null;
  }

  const styles = {
    closure: {
      background: 'bg-brand-red text-white',
      icon: AlertCircle
    },

    information: {
      background: 'bg-brand-black text-white',
      icon: Info
    },

    promotion: {
      background: 'bg-brand-red text-white',
      icon: Megaphone
    },

    reopening: {
      background: 'bg-green-700 text-white',
      icon: CheckCircle
    },

    hours: {
      background: 'bg-orange-700 text-white',
      icon: Clock
    }
  };

  const currentStyle = styles[announcement.type];
  const Icon = currentStyle.icon;

  return (
    <motion.aside
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className={`relative w-full ${currentStyle.background}`}
      role="status"
    >

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 lg:py-5">

        <div className="flex items-start sm:items-center justify-center gap-3">

          <div className="shrink-0 mt-1 sm:mt-0">
            <Icon size={24} />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">

            <span className="font-black uppercase tracking-wide text-xs sm:text-sm">

              {announcement.title}

            </span>

            <span className="hidden sm:block opacity-40">
              |
            </span>

            <p className="text-xs sm:text-sm font-medium leading-relaxed">

              {announcement.message}

            </p>

          </div>

        </div>

      </div>

    </motion.aside>
  );
};

export default Announcement;
