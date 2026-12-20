import { wiring } from './wiring.js';

import basics from './basics.js';
import arduino from './arduino.js';
import room from './room.js';
import project from './project.js';

export const content = { ...basics, ...arduino, ...room, ...project, ...wiring };
