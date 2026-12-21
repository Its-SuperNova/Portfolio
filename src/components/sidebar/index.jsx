'use client'
import styles from './style.module.scss'
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { useAshwinChat } from './nav/useAshwinChat';
import { AnimatePresence, motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useFooterInView } from '../hooks/useFooterInView';
import { useChatScrollLock } from './useChatScrollLock';

const loadNav = () => import('./nav');
const Nav = dynamic(loadNav);

export default function Home() {

  const [isActive, setIsActive] = useState(false);
  const pathname = usePathname();
  const footerInView = useFooterInView();
  // Lives here (not in Nav) so the conversation survives closing the panel and navigating.
  const chat = useAshwinChat();
  useChatScrollLock(isActive);

  useEffect( () => {
    if(isActive) setIsActive(false)
  }, [pathname])

  return (
    <>
    <div className={styles.main}>

      <div className={`${styles.header} ${isActive ? styles.headerActive : ""} ${footerInView && !isActive ? styles.headerOnFooter : ""}`}>
        <motion.div
          layout="position"
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          onClick={() => {setIsActive(!isActive)}}
          onPointerEnter={() => { void loadNav(); }}
          onFocus={() => { void loadNav(); }}
          className={styles.trigger}
        >
          <div className={styles.button}>
            <svg
              width={15}
              height={16}
              viewBox="0 0 39 42"
              aria-hidden="true"
              className={`${styles.star} ${isActive ? styles.starActive : ""}`}
            >
              <path
                d="M19.5 42C19.5 27.9973 13.0025 21 0 21C13.0025 21 19.5 14.0027 19.5 0C19.5 14.0027 25.9975 21 39 21C25.9975 21 19.5 27.9973 19.5 42Z"
                fill="currentColor"
              />
            </svg>
          </div>
          <div className={styles.label}>
            <div className={styles.labelInner}>
              <p>Ashwin LLM</p>
            </div>
          </div>
        </motion.div>
      </div>

    </div>
    <AnimatePresence>
      {isActive && (
        <motion.div
          key="ashwin-chat-backdrop"
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          aria-hidden="true"
        />
      )}
      {isActive && <Nav key="ashwin-chat-panel" chat={chat} onClose={() => setIsActive(false)} />}
    </AnimatePresence>
    </>
  )
}
