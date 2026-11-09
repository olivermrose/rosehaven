<script lang="ts" module>
	export type HeadingLevel = 2 | 3 | 4;
</script>

<script lang="ts">
	import { ArrowDown01Icon } from "@hugeicons/core-free-icons";
	import { HugeiconsIcon } from "@hugeicons/svelte";

	interface Props {
		value: HeadingLevel | 0;
		onselect: (level: HeadingLevel | 0) => void;
	}

	const { value, onselect }: Props = $props();
	const id = $props.id();

	const menuId = `heading-menu-${id}`;
	const anchor = `--heading-anchor-${id}`;

	const options = [
		{ level: 0, label: "Text", short: "Text", class: "text-sm" },
		{ level: 2, label: "Heading 2", short: "H2", class: "text-lg font-semibold" },
		{ level: 3, label: "Heading 3", short: "H3", class: "text-base font-semibold" },
		{ level: 4, label: "Heading 4", short: "H4", class: "text-sm font-semibold" },
	] as const;

	let menu = $state<HTMLDivElement>();

	const current = $derived(options.find((option) => option.level === value) ?? options[0]);

	function select(level: 0 | HeadingLevel) {
		onselect(level);
		menu?.hidePopover();
	}
</script>

<button
	class="flex h-8 shrink-0 items-center gap-1 rounded-lg pr-1.5 pl-2.5 text-xs font-medium text-foreground/65 transition-colors hover:bg-foreground/8 hover:text-foreground"
	title="Text style"
	type="button"
	popovertarget={menuId}
	aria-label="Text style: {current.label}"
	aria-haspopup="menu"
	style:anchor-name={anchor}
>
	<span class="w-7 text-left">{current.short}</span>
	<HugeiconsIcon icon={ArrowDown01Icon} size={14} strokeWidth={1.75} />
</button>

<div
	id={menuId}
	class="m-0 mt-1.5 min-w-40 rounded-lg border border-border bg-surface p-1 shadow-[0_8px_24px_-6px_rgb(0_0_0/0.18),0_2px_6px_-2px_rgb(0_0_0/0.08)]"
	popover
	role="menu"
	aria-label="Text style"
	style:position-anchor={anchor}
	bind:this={menu}
>
	<ul>
		{#each options as option (option.level)}
			<li>
				<button
					class={[
						"block w-full rounded-md px-2.5 py-1.5 text-left transition-colors hover:bg-foreground/7",
						"aria-checked:bg-foreground/7",
						option.class,
					]}
					type="button"
					role="menuitemradio"
					aria-checked={option.level === value}
					onclick={() => select(option.level)}
				>
					{option.label}
				</button>
			</li>
		{/each}
	</ul>
</div>
