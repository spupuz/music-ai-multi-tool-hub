import React, { useState, useRef, useEffect, useCallback, useId } from 'react';
import { ChevronDownIcon } from '@/components/Icons';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  id?: string;
  label?: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
  labelClassName?: string;
  containerClassName?: string;
  placeholder?: string;
  disabled?: boolean;
  ariaLabel?: string;
  title?: string;
}

const Select: React.FC<SelectProps> = ({
  id,
  label,
  options,
  value,
  onChange,
  className = '',
  labelClassName = '',
  containerClassName = '',
  placeholder = 'Select an option',
  disabled = false,
  ariaLabel,
  title
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const listboxId = useId();

  const selectedIndex = options.findIndex(opt => opt.value === value);
  const selectedOption = selectedIndex === -1 ? undefined : options[selectedIndex];
  const accessibleName = ariaLabel || label || placeholder;

  const close = useCallback((returnFocus = true) => {
    setIsOpen(false);
    setActiveIndex(-1);
    // Only take focus back when the menu itself still owns it, so a click on
    // another control is never yanked away from the user.
    if (returnFocus && dropdownRef.current?.contains(document.activeElement)) {
      triggerRef.current?.focus();
    }
  }, []);

  const open = useCallback((startIndex?: number) => {
    const next = startIndex ?? (selectedIndex === -1 ? 0 : selectedIndex);
    setActiveIndex(next);
    setIsOpen(true);
  }, [selectedIndex]);

  const choose = useCallback((index: number) => {
    const option = options[index];
    if (option) onChange(option.value);
    close();
  }, [options, onChange, close]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        close();
      }
    };
    if (!disabled) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [disabled, close]);

  // Roving focus: the active option owns DOM focus while the menu is open so the
  // ARIA listbox keyboard pattern (arrows / Home / End / Esc) behaves predictably.
  useEffect(() => {
    if (isOpen && activeIndex >= 0) {
      optionRefs.current[activeIndex]?.focus();
    }
  }, [isOpen, activeIndex]);

  const handleToggle = () => {
    if (disabled) return;
    if (isOpen) {
      close();
    } else {
      open();
    }
  };

  const handleTriggerKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled || isOpen) return;
    // Enter and Space fall through to the native button click, which toggles the menu.
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const start = event.key === 'ArrowUp'
        ? (selectedIndex === -1 ? options.length - 1 : selectedIndex)
        : (selectedIndex === -1 ? 0 : selectedIndex);
      open(start);
    }
  };

  const handleListboxKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (options.length === 0) return;
    // Key events on the focused option bubble here; fall back to the active index
    // when the event originated on the wrapper itself.
    const optionNode = (event.target as HTMLElement).closest<HTMLElement>('[role="option"]');
    const fromEvent = optionNode ? Number(optionNode.dataset.index) : NaN;
    const index = Number.isNaN(fromEvent) ? activeIndex : fromEvent;
    if (index < 0 || index >= options.length) return;

    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp': {
        event.preventDefault();
        const step = event.key === 'ArrowDown' ? 1 : -1;
        setActiveIndex((index + step + options.length) % options.length);
        break;
      }
      case 'Home':
        event.preventDefault();
        setActiveIndex(0);
        break;
      case 'End':
        event.preventDefault();
        setActiveIndex(options.length - 1);
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        choose(index);
        break;
      case 'Escape':
        event.preventDefault();
        close();
        break;
      case 'Tab':
        // Close the menu and park focus back on the trigger so the next Tab
        // moves on from a known place instead of being dropped on <body>.
        event.preventDefault();
        close();
        break;
      default:
        break;
    }
  };

  return (
    <div className={`relative ${containerClassName}`} ref={dropdownRef}>
      {label && (
        <label
          htmlFor={id}
          className={`block text-xs font-black uppercase tracking-widest mb-2 opacity-70 ml-1 ${labelClassName}`}
        >
          {label}
        </label>
      )}

      <button
        id={id}
        ref={triggerRef}
        type="button"
        onClick={handleToggle}
        onKeyDown={handleTriggerKeyDown}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-label={accessibleName}
        title={title}
        className={`
          w-full flex items-center justify-between px-4 py-2.5 rounded-xl
          transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]
          border backdrop-blur-md shadow-lg font-bold text-sm
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500
          ${disabled
            ? 'opacity-40 cursor-not-allowed border-gray-200 dark:border-white/5 bg-black/10'
            : isOpen
              ? 'border-white/40 ring-4 ring-white/10 dark:ring-white/5 bg-white dark:bg-white/10'
              : 'border-gray-300 dark:border-white/20 hover:border-white/30 bg-white dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10'
          }
          dark:text-white text-gray-900 ${className}
        `}
      >
        <span className="truncate">
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDownIcon
          className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''} opacity-60 ml-2`}
        />
      </button>

      {isOpen && (
        <div
          className="absolute z-[100] w-full mt-2 overflow-hidden rounded-2xl border border-gray-300 dark:border-white/10 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl shadow-2xl animate-fadeIn"
          role="listbox"
          id={listboxId}
          aria-label={accessibleName}
        >
          <div
            className="max-h-60 overflow-y-auto scrollbar-thin scrollbar-thumb-white/20 py-1"
            onKeyDown={handleListboxKeyDown}
          >
            {options.map((option, optionIndex) => (
              <button
                key={option.value}
                ref={node => { optionRefs.current[optionIndex] = node; }}
                type="button"
                role="option"
                aria-selected={value === option.value}
                data-index={optionIndex}
                onClick={() => choose(optionIndex)}
                tabIndex={-1}
                className={`
                  w-full text-left px-4 py-3 text-sm font-bold transition-colors
                  ${value === option.value
                    ? 'bg-emerald-500/15 dark:bg-white/20 text-emerald-700 dark:text-emerald-400'
                    : 'hover:bg-gray-100 dark:hover:bg-white/10 dark:text-white text-gray-800'
                  }
                `}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Select;