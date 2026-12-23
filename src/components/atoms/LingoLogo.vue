<script setup lang="ts">
import svgPaths from '@/imports/svg-ycmq5i0px2'

defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    className?: string
    /** Destino del enlace; con `null` el logo se muestra sin enlace */
    to?: string | null
  }>(),
  {
    className: 'w-12 h-12',
    to: '/dashboard',
  },
)
</script>

<template>
  <component
    :is="props.to ? 'RouterLink' : 'span'"
    v-bind="
      props.to
        ? { to: props.to, 'aria-label': 'LingoQuesto, ir al inicio' }
        : { role: 'img', 'aria-label': 'LingoQuesto' }
    "
    class="inline-block shrink-0 rounded-xl"
  >
    <span class="relative block" :class="[props.className, $attrs.class]">
      <span class="absolute inset-0 bg-gradient-to-br from-[#967AFE] to-[#48D19C] rounded-[28%]" />
      <span class="absolute inset-0 flex items-center justify-center">
        <svg
          class="w-[60%] h-[60%]"
          fill="none"
          preserveAspectRatio="xMidYMid meet"
          viewBox="0 0 151 122"
          aria-hidden="true"
        >
          <g>
            <path :d="(svgPaths as any).p1a4be500" fill="black" />
            <path :d="(svgPaths as any).p287b7900" fill="white" />
            <path :d="(svgPaths as any).p1ea77400" fill="white" />
          </g>
        </svg>
      </span>
    </span>
  </component>
</template>
