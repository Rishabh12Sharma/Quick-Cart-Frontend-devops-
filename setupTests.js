import "@testing-library/jest-dom";  // ✅ ADD THIS

import { TextEncoder, TextDecoder } from "util";

global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;