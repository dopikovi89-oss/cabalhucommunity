<?php
// CABAL HU Community 2.0 configuration. Keep this file private.
define('CABAL_DATA_DIR', __DIR__ . '/storage');
define('CABAL_SETUP_KEY', getenv('CABAL_SETUP_KEY') ?: 'SET_A_PRIVATE_RANDOM_KEY_IN_CONFIG');
define('CABAL_MAX_LOGIN_ATTEMPTS', 10);
