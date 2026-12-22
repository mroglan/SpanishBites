import {TextEncoder, TextDecoder} from 'util'
Object.assign(globalThis, {TextEncoder, TextDecoder})
import {configure} from 'enzyme'
import React18Adapter from '@cfaester/enzyme-adapter-react-18'

configure({adapter: new React18Adapter()})