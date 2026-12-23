import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import {afterEach, vi} from 'vitest'
import {Globals} from '@react-spring/web'
Globals.assign({skipAnimation: true})
afterEach(cleanup)
Object.defineProperty(window, 'matchMedia', {writable: true, value: vi.fn().mockImplementation(query => ({matches: false, media: query, onchange: null, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent() { return true }}))})
window.scroll = vi.fn()
window.scrollTo = vi.fn()
globalThis.IntersectionObserver = class {observe() {} unobserve() {} disconnect() {}} as any
vi.mock('next/router', () => ({default: {push: vi.fn(), events: {on: vi.fn(), off: vi.fn()}}, useRouter: () => ({query: {}, push: vi.fn(), pathname: '/library', asPath: '/library'})}))
vi.mock('axios', () => ({default: Object.assign(vi.fn().mockResolvedValue({data: {}}), {defaults: {headers: {post: {}}}})}))
