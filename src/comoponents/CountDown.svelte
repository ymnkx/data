<script lang="ts">
  import Plate from './Plate.svelte';
  import DateTimePicker from './DateTimePicker.svelte';

  let intervalId: any;

  const getInitialTargetDate = () => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const dateParam = urlParams.get('date');
      if (dateParam) {
        let parsedDate: Date;

        if (dateParam.includes('T')) {
          parsedDate = new Date(dateParam);
        } else {
          const parts = dateParam.split('-');
          if (parts.length === 5) {
            const [year, month, day, hour, minute] = parts;
            parsedDate = new Date(parseInt(year), parseInt(month) - 1, parseInt(day), parseInt(hour), parseInt(minute));
          } else {
            parsedDate = new Date(dateParam);
          }
        }

        if (!isNaN(parsedDate.getTime())) {
          return parsedDate;
        }
      }
    }
    return new Date(`${new Date().getFullYear() + 1}-01-01T00:00:00`);
  };

  let targetDate = $state(getInitialTargetDate());
  let currentTime = $state(Date.now());
  let isDetailedMode = $state(true);

  const countdown = $derived(Math.floor((targetDate.getTime() - currentTime) / 1000));
  const isPast = $derived(countdown < 0);

  const formatCountdownDetailed = (countdown: number) => {
    const absCountdown = Math.abs(countdown);
    const years = Math.floor(absCountdown / (365 * 86400));
    const days = Math.floor((absCountdown % (365 * 86400)) / 86400);
    const hours = Math.floor((absCountdown % 86400) / 3600);
    const minutes = Math.floor((absCountdown % 3600) / 60);
    const seconds = absCountdown % 60;
    const timeString = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

    return {
      years: years > 0 ? `${years.toString()}y` : '',
      days: days > 0 ? `${days.toString()}d` : '',
      time: timeString,
    };
  };

  const formatCountdownSeconds = (countdown: number) => {
    return `${Math.abs(countdown).toLocaleString()}s`;
  };

  const formattedCountdown = $derived(
    isDetailedMode
      ? formatCountdownDetailed(countdown)
      : { years: '', days: '', time: formatCountdownSeconds(countdown) },
  );

  const toggleMode = () => {
    isDetailedMode = !isDetailedMode;
  };

  const formatDateForUrl = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hour = String(date.getHours()).padStart(2, '0');
    const minute = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day}-${hour}-${minute}`;
  };

  const handleDateTimeChange = (newDate: Date) => {
    targetDate = newDate;

    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('date', formatDateForUrl(newDate));
      window.history.replaceState({}, '', url.toString());
    }
  };

  $effect(() => {
    intervalId = setInterval(() => {
      currentTime = Date.now();
    }, 1000);

    return () => clearInterval(intervalId);
  });
</script>

<div class="stack">
  <div class="menu">
    <DateTimePicker {targetDate} onDateTimeChange={handleDateTimeChange} />
  </div>
  <div class="main">
    <Plate>
      <div class="wrapper">
        <div class="countdown" class:-is-past={isPast}>
          <div class="countdown_item">
            {#if formattedCountdown.years}
              <span class="countdown_years">{formattedCountdown.years}</span>
            {/if}
            {#if formattedCountdown.days}
              <span class="countdown_days">{formattedCountdown.days}</span>
            {/if}
            <span class="countdown_time">{formattedCountdown.time}</span>
          </div>
          <div class="countdown_mode">
            <button class="mode-toggle" onclick={toggleMode}>
              {isDetailedMode ? 'Seconds Only' : 'hh:mm:ss'}
            </button>
          </div>
        </div>
      </div>
    </Plate>
  </div>
</div>

<style lang="scss">
  @use '../styles/develop.scss' as *;

  .stack {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
  }

  .main {
    flex: 1;
    max-height: 100%;
    min-height: 0;
  }

  .wrapper {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    overflow-y: scroll;
    max-height: 100%;
    padding-block: 2rem;
  }

  .countdown {
    @include roboto-mono(300);
    color: #051c4b;
    &.-is-past {
      color: #ef4444;
    }
  }

  .countdown_item {
    font-size: min(16vw, 10rem);
    line-height: 1;
    font-feature-settings: 'palt';
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }
  .countdown_years,
  .countdown_days,
  .countdown_time {
    word-break: break-all;
    text-align: left;
  }

  .mode-toggle {
    background: #2563eb;
    color: white;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 0.375rem;
    cursor: pointer;
    font-size: 0.875rem;
    transition: background-color 0.2s;

    &:hover {
      background: #1d4ed8;
    }

    &:active {
      background: #1e40af;
    }
  }

  .countdown_mode {
    display: none;
  }
</style>
