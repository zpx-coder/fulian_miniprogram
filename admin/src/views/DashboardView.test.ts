import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import DashboardView from './DashboardView.vue'

describe('DashboardView', () => {
  it('renders the dashboard title', () => {
    const wrapper = mount(DashboardView)
    expect(wrapper.text()).toContain('数据总览')
  })
})
