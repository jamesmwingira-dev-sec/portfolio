import { useEffect, useRef } from 'react';

/**
 * Listens for a hidden typed phrase anywhere on the page (like the classic
 * Konami code, but with real characters) and fires a callback when matched.
 * Case-insensitive. Buffer is capped to the phrase length so it can't grow
 * unbounded during normal typing/browsing.
 */
export default function useTypedSequence(phrase, onMatch) {
    const bufferRef = useRef('');

    useEffect(() => {
        const target = phrase.toLowerCase();

        const handleKeyDown = (e) => {
            // Ignore modifier-only presses and typing inside form fields so the
            // easter egg doesn't fire while someone's filling out the contact form.
            const tag = e.target.tagName;
            if (tag === 'INPUT' || tag === 'TEXTAREA') return;
            if (e.key.length !== 1) return;

            bufferRef.current = (bufferRef.current + e.key.toLowerCase()).slice(-target.length);

            if (bufferRef.current === target) {
                bufferRef.current = '';
                onMatch();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [phrase, onMatch]);
}