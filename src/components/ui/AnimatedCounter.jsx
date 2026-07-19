import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

export default function AnimatedCounter({ end, duration = 2, suffix = '', prefix = '' }) {
  const { ref, inView } = useInView({ triggerOnce: true });

  return (
    <span ref={ref} className="font-mono">
      {inView ? (
        <CountUp start={0} end={end} duration={duration} suffix={suffix} prefix={prefix} />
      ) : (
        `${prefix}0${suffix}`
      )}
    </span>
  );
}
