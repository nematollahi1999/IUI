<script lang="ts">
  import { Calendar, CalendarMonth } from "$lib/components/ui/calendar"
</script>

<div class="d-row" style="align-items:flex-start;gap:24px"><Calendar defaultValue="2026-12-22"><CalendarMonth /></Calendar><Calendar mode="range" defaultValue={["2026-12-08", "2026-12-17"]}><CalendarMonth /></Calendar></div>
