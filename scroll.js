// A cached 9.1 entry can still request this script. Load the independent mobile edition instead.
location.replace(new URL('./?v=93',location.href).href)
