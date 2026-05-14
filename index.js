/*
This file contains code from IceFog72/SillyTavern-ProbablyTooManyTabs
Original Repository: https://github.com/IceFog72/SillyTavern-ProbablyTooManyTabs
Original Author: IceFog72
index.js source: https://github.com/IceFog72/SillyTavern-ProbablyTooManyTabs/blob/4a2b0347c5f7cc857e6d1fd28b4bcb4b81938ca1/index.js
License: GNU GPL v3.0

Modifications: Removed everything that isn't needed or related for the context-status-bar.js module
*/

import { eventSource, event_types } from '../../../../script.js';

import { initStatusBar } from './context-status-bar.js';

// Function source: https://github.com/IceFog72/SillyTavern-ProbablyTooManyTabs/blob/4a2b0347c5f7cc857e6d1fd28b4bcb4b81938ca1/index.js#L37
// removed all of the unused calls
function initSubsystems() {
    initStatusBar();
}

// IIFE source: https://github.com/IceFog72/SillyTavern-ProbablyTooManyTabs/blob/4a2b0347c5f7cc857e6d1fd28b4bcb4b81938ca1/index.js#L588
// removed all of the unrelated functions
(function () {
    function initApp() {
        initSubsystems();
    }
    eventSource.on(event_types.APP_READY, () => { initApp(); });
})();