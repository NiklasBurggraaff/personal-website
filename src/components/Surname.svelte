<script lang="ts">
    const correct = "Burggraaff";
    const spellings = [correct, "Burggraaf", "Burgraaf", "B9"];
    let surname = $state(correct);
    let animateIntro = $state(true);
    let open = $state(false);
    let pinned = $state(false);
    let root: HTMLSpanElement;
    let trigger: HTMLButtonElement;

    function close() {
        open = pinned = false;
    }

    function dismissOutside(event: Event) {
        if (event.target instanceof Node && !root.contains(event.target)) close();
    }

    function choose(value: string) {
        surname = value;
        trigger.focus({ preventScroll: true });
        // Keep the download action in reach after restoring the spelling.
        open = pinned = value === correct;
    }
</script>

<svelte:window
    onpointerdown={dismissOutside}
    onfocusin={dismissOutside}
    onkeydown={(event) => {
        if (open && event.key === "Escape") {
            if (root.contains(document.activeElement)) trigger.focus();
            close();
        }
    }}
/>

<span
    bind:this={root}
    class:intro={animateIntro}
    class="relative inline-flex w-[11ch] items-center"
    onpointerenter={(event) => { if (event.pointerType === "mouse") { animateIntro = false; open = true; } }}
    onpointerleave={() => { if (!pinned && !root.contains(document.activeElement)) close(); }}
>
    <button
        bind:this={trigger}
        type="button"
        class="cursor-pointer underline decoration-red decoration-wavy decoration-[0.045em] underline-offset-[0.09em]"
        aria-expanded={open}
        aria-controls="spelling-suggestions"
        aria-label={surname + ", spelling suggestions"}
        onclick={() => { animateIntro = false; open = pinned = !pinned; }}
    >{surname}</button>
    <span aria-hidden="true" class="caret bg-base-800 dark:bg-base-200"></span>
    <span
        id="spelling-suggestions"
        hidden={!open}
        class="absolute left-0 top-full z-30 w-56 pt-3 text-left text-sm text-base-800 dark:text-base-200"
    >
        <span class="bg-lighter block rounded border border-base-500/40 p-1 shadow-xl">
            <span class="block px-3 py-1 text-xs text-base-600 dark:text-base-400">Did you mean?</span>
            {#each spellings as option}
                {#if option !== surname}
                    <button type="button" onclick={() => choose(option)}>{option}</button>
                {/if}
            {/each}
            {#if surname === correct}
                <a href="/Niklas-Burggraaff-CV.pdf" download onclick={() => { trigger.focus(); close(); }}>
                    Remember me <span class="text-xs">↓ CV.pdf</span>
                </a>
            {/if}
        </span>
    </span>
</span>

<style>
    .caret {
        width: 0.045em;
        height: 1em;
        margin-left: 0.08em;
    }

    @media screen and (prefers-reduced-motion: no-preference) {
        .caret { animation: blink 1s step-end infinite; }
        .intro .caret {
            animation: type 900ms steps(10), blink 1s step-end 900ms infinite;
        }
        .intro button[aria-expanded] {
            animation: reveal 900ms steps(10);
        }

    }

    @keyframes reveal {
        from { clip-path: inset(-0.4em 100% -0.4em 0); }
        to { clip-path: inset(-0.4em 0 -0.4em 0); }
    }
    @keyframes type {
        from { transform: translateX(-10ch); }
        to { transform: translateX(0); }
    }
    @keyframes blink {
        from, to { opacity: 1; }
        50% { opacity: 0; }
    }

    #spelling-suggestions :is(button, a) {
        display: flex;
        justify-content: space-between;
        width: 100%;
        padding: 0.5rem 0.75rem;
        cursor: pointer;
    }
    #spelling-suggestions a {
        border-top: 1px solid #9e9e9e66;
    }
    #spelling-suggestions :is(button, a):is(:hover, :focus-visible) {
        background: #61a3e633;
    }
</style>
