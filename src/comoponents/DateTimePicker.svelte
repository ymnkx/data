<script lang="ts">
  import { formatDateTimeString } from '../lib/DateTimeUtils';
  import Plate from './Plate.svelte';

  interface Props {
    targetDate: Date;
    onDateTimeChange: (newDate: Date) => void;
  }

  let { targetDate, onDateTimeChange }: Props = $props();

  let isSettingMode = $state(false);
  let year = $state(targetDate.getFullYear());
  let month = $state(targetDate.getMonth() + 1);
  let day = $state(targetDate.getDate());
  let hour = $state(targetDate.getHours());
  let minute = $state(targetDate.getMinutes());

  const toggleSettingMode = () => {
    if (!isSettingMode) {
      year = targetDate.getFullYear();
      month = targetDate.getMonth() + 1;
      day = targetDate.getDate();
      hour = targetDate.getHours();
      minute = targetDate.getMinutes();
    }
    isSettingMode = !isSettingMode;
  };

  const applyChanges = () => {
    const newDate = new Date(year, month - 1, day, hour, minute);
    if (!isNaN(newDate.getTime())) {
      onDateTimeChange(newDate);
      isSettingMode = false;
    }
  };

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month, 0).getDate();
  };

  const generateYears = () => {
    const currentYear = new Date().getFullYear();
    const years = [];
    for (let i = 1970; i <= currentYear + 100; i++) {
      years.push(i);
    }
    return years;
  };

  const generateMonths = () => {
    return Array.from({ length: 12 }, (_, i) => i + 1);
  };

  const generateDays = () => {
    const daysInMonth = getDaysInMonth(year, month);
    return Array.from({ length: daysInMonth }, (_, i) => i + 1);
  };

  const generateHours = () => {
    return Array.from({ length: 24 }, (_, i) => i);
  };

  const generateMinutes = () => {
    return Array.from({ length: 60 }, (_, i) => i);
  };
</script>

<div>
  <Plate type="black">
    <div class="datetime-picker">
      <div class="display">
        <div class="target-date">{formatDateTimeString(targetDate).dateStr}</div>
        <div class="target-time">{formatDateTimeString(targetDate).timeStr}</div>
      </div>
      <div class="button">
        <button class="setting-button" onclick={toggleSettingMode}>
          {isSettingMode ? 'Cancel' : 'Set'}
        </button>
      </div>
    </div>
  </Plate>

  {#if isSettingMode}
    <Plate type="black">
      <div class="edit-section">
        <div class="edit-form">
          <div class="time-selectors">
            <div class="selector-group -year">
              <label for="year-select">年</label>
              <select id="year-select" bind:value={year} class="year-select">
                {#each generateYears() as yearOption}
                  <option value={yearOption}>{yearOption}</option>
                {/each}
              </select>
            </div>
            <div class="selector-group">
              <label for="month-select">月</label>
              <select id="month-select" bind:value={month} class="month-select">
                {#each generateMonths() as monthOption}
                  <option value={monthOption}>{monthOption}</option>
                {/each}
              </select>
            </div>
            <div class="selector-group">
              <label for="day-select">日</label>
              <select id="day-select" bind:value={day} class="day-select">
                {#each generateDays() as dayOption}
                  <option value={dayOption}>{dayOption}</option>
                {/each}
              </select>
            </div>
            <div class="selector-group -hour">
              <label for="hour-select">時</label>
              <select id="hour-select" bind:value={hour} class="hour-select">
                {#each generateHours() as hourOption}
                  <option value={hourOption}>{String(hourOption).padStart(2, '0')}</option>
                {/each}
              </select>
            </div>
            <div class="selector-group">
              <label for="minute-select">分</label>
              <select id="minute-select" bind:value={minute} class="minute-select">
                {#each generateMinutes() as minuteOption}
                  <option value={minuteOption}>{String(minuteOption).padStart(2, '0')}</option>
                {/each}
              </select>
            </div>
            <button class="apply-button" onclick={applyChanges}>Set</button>
          </div>
        </div>
        <div class="edit-buttons">
          <div class="edit-preset">
            <button
              class="preset-button"
              onclick={() => {
                const now = new Date();
                year = now.getFullYear();
                month = now.getMonth() + 1;
                day = now.getDate() + 1;
                hour = 0;
                minute = 0;
                applyChanges();
              }}
            >
              TODAY
            </button>
            <button
              class="preset-button"
              onclick={() => {
                const now = new Date();
                year = now.getFullYear() + 1;
                month = 1;
                day = 1;
                hour = 0;
                minute = 0;
                applyChanges();
              }}
            >
              {new Date().getFullYear()}
            </button>
          </div>
        </div>
      </div>
    </Plate>
  {/if}
</div>

<style lang="scss">
  @use '../styles/develop.scss' as *;

  .datetime-picker {
    display: flex;
    width: 100%;
    height: calc(2 * var(--plate-radius));
    justify-content: space-between;
    align-content: center;
    align-items: center;
  }

  .display {
    display: flex;
    @include roboto-mono(300);
    gap: 1rem;
  }

  .setting-button {
    background: #10b981;
    color: white;
    border: none;
    border-radius: 0.375rem;
    cursor: pointer;
    transition: background-color 0.2s;
    white-space: nowrap;

    &:hover {
      background: #059669;
    }

    &:active {
      background: #047857;
    }
  }

  .edit-section {
    padding: 0.75rem 0 1.5rem 0;
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
    flex-direction: column;
    align-items: center;
    max-width: 22rem;
    margin-inline: auto;
  }

  .edit-form {
    display: flex;
    gap: 0.5rem;
    width: 100%;
  }

  .time-selectors {
    display: flex;
    gap: 0.25rem;
    width: 100%;
    align-items: end;
  }

  .selector-group {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.25rem;
    flex: 1;

    &.-year {
      flex: 1.5;
    }

    &.-hour {
      margin-left: 0.25rem;
    }

    label {
      font-size: 0.75rem;
      font-weight: 500;
    }

    select {
      width: 100%;
      text-align: center;
      background: white;
      border: 1px solid #d1d5db;
      padding: 0.5rem 0.5rem;
      border-radius: 0.375rem;
      font-size: 0.875rem;
      color: #374151;
      cursor: pointer;
      appearance: none;

      &:focus {
        outline: none;
        border-color: #2563eb;
        box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
      }
    }
  }

  .year-select {
    min-width: 4em;
  }

  .edit-buttons {
    width: 100%;
    display: flex;
    justify-content: space-between;
    height: fit-content;
    padding-bottom: 0.25rem;
  }

  .apply-button {
    background: #2563eb;
    color: white;
    padding: 0.5rem 1rem;
    border-radius: 0.375rem;
    cursor: pointer;
    font-size: 0.875rem;
    transition: background-color 0.2s;
    margin-left: 0.25rem;

    &:hover {
      background: #1d4ed8;
    }

    &:active {
      background: #1e40af;
    }
  }
  .preset-button {
    background: #eb7425;
    color: white;
  }
</style>
