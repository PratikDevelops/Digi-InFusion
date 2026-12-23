
'use client';

import { cn } from '@/utils/cn';
import Springer from '@/utils/springer';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import React, {
  ReactElement,
  Ref,
  cloneElement,
  useRef,
} from 'react';

// Register GSAP plugins
gsap.registerPlugin(useGSAP, ScrollTrigger);

interface RevealAnimationProps {
  children: ReactElement<{
    className?: string;
    ref?: Ref<HTMLElement>;
    'data-ns-animate'?: boolean;
  }>;
  duration?: number;
  delay?: number;
  offset?: number;
  instant?: boolean;
  start?: string;
  end?: string;
  direction?: 'up' | 'down' | 'left' | 'right';
  useSpring?: boolean;
  rotation?: number;
  animationType?: 'from' | 'to';
  className?: string;
}

const RevealAnimation = ({
  children,
  duration = 0.6,
  delay = 0,
  offset = 60,
  instant = false,
  start = 'top 90%',
  end = 'top 50%',
  direction = 'down',
  useSpring = false,
  rotation = 0,
  animationType = 'from',
  className = '',
}: RevealAnimationProps) => {
  const elementRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const element = elementRef.current;

      if (!element) return;

      // Respect reduced-motion accessibility preferences
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) {
        gsap.set(element, {
          clearProps: 'all',
        });
        return;
      }

      // Calculate animation direction
      let x = 0;
      let y = 0;

      switch (direction) {
        case 'left':
          x = -offset;
          break;

        case 'right':
          x = offset;
          break;

        case 'down':
          y = offset;
          break;

        case 'up':
        default:
          y = -offset;
          break;
      }

      // Get easing
      const spring = useSpring
        ? Springer.default(0.2, 0.8)
        : 'power2.out';

      // Define initial animation state
      const fromVars: gsap.TweenVars =
        animationType === 'from'
          ? {
            opacity: 0,
            filter: 'blur(16px)',
            x,
            y,
            rotation,
          }
          : {
            opacity: 1,
            filter: 'blur(0px)',
            x,
            y,
            rotation: 0,
          };

      // Define final animation state
      const toVars: gsap.TweenVars =
        animationType === 'from'
          ? {
            opacity: 1,
            filter: 'blur(0px)',
            x: 0,
            y: 0,
            rotation: 0,
          }
          : {
            opacity: 1,
            filter: 'blur(0px)',
            x: 0,
            y: 0,
            rotation,
          };

      // Animation configuration
      const animationConfig: gsap.TweenVars = {
        duration,
        delay,
        ease: spring,
        overwrite: 'auto',
      };

      // Add ScrollTrigger when animation is not instant
      if (!instant) {
        animationConfig.scrollTrigger = {
          trigger: element,
          start,
          end,
          toggleActions: 'play none none none',
          once: true,
          invalidateOnRefresh: true,
        };
      }

      // Create animation
      gsap.fromTo(
        element,
        fromVars,
        {
          ...toVars,
          ...animationConfig,
        }
      );
    },
    {
      scope: elementRef,
      dependencies: [
        duration,
        delay,
        offset,
        instant,
        start,
        end,
        direction,
        useSpring,
        rotation,
        animationType,
      ],
      revertOnUpdate: true,
    }
  );

  if (!children || !React.isValidElement(children)) {
    return null;
  }

  return cloneElement(children, {
    ref: elementRef,
    className: cn(children.props.className, className),
    'data-ns-animate': true,
  });
};

export default RevealAnimation;
