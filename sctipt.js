
var templateInfo = document.getElementById("TemplateInfo");
var template = document.getElementById("Template");
var systemTemplate = document.getElementById("SystemTemplate");

var parent = document.getElementById("parent");

var data = {
    "Subsystems": {
        "MainScanner": {
            "0": {
                "Description": "Classic directional scanner.",
                "Ticks": 0,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "angleSpeed": {
                        "Label": "Angle speed",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "deg/tick"
                    },
                    "maximumRange": {
                        "Label": "Maximum range",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    },
                    "maximumWidth": {
                        "Label": "Maximum width",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "deg"
                    },
                    "rangeSpeed": {
                        "Label": "Range speed",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    },
                    "widthSpeed": {
                        "Label": "Width speed",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "1": {
                "Description": "Classic directional scanner.",
                "Ticks": 30,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 2,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 8,
                "Infos": {
                    "angleSpeed": {
                        "Label": "Angle speed",
                        "Key": null,
                        "MinimumValue": 5,
                        "MaximumValue": 5,
                        "Unit": "deg/tick"
                    },
                    "maximumRange": {
                        "Label": "Maximum range",
                        "Key": null,
                        "MinimumValue": 200,
                        "MaximumValue": 200,
                        "Unit": ""
                    },
                    "maximumWidth": {
                        "Label": "Maximum width",
                        "Key": null,
                        "MinimumValue": 60,
                        "MaximumValue": 60,
                        "Unit": "deg"
                    },
                    "rangeSpeed": {
                        "Label": "Range speed",
                        "Key": null,
                        "MinimumValue": 10,
                        "MaximumValue": 10,
                        "Unit": "/tick"
                    },
                    "widthSpeed": {
                        "Label": "Width speed",
                        "Key": null,
                        "MinimumValue": 2.5,
                        "MaximumValue": 2.5,
                        "Unit": "/tick"
                    }
                }
            },
            "2": {
                "Description": "Classic directional scanner.",
                "Ticks": 40,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 4,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 16,
                "Infos": {
                    "angleSpeed": {
                        "Label": "Angle speed",
                        "Key": null,
                        "MinimumValue": 5,
                        "MaximumValue": 5,
                        "Unit": "deg/tick"
                    },
                    "maximumRange": {
                        "Label": "Maximum range",
                        "Key": null,
                        "MinimumValue": 300,
                        "MaximumValue": 300,
                        "Unit": ""
                    },
                    "maximumWidth": {
                        "Label": "Maximum width",
                        "Key": null,
                        "MinimumValue": 90,
                        "MaximumValue": 90,
                        "Unit": "deg"
                    },
                    "rangeSpeed": {
                        "Label": "Range speed",
                        "Key": null,
                        "MinimumValue": 10,
                        "MaximumValue": 10,
                        "Unit": "/tick"
                    },
                    "widthSpeed": {
                        "Label": "Width speed",
                        "Key": null,
                        "MinimumValue": 2.5,
                        "MaximumValue": 2.5,
                        "Unit": "/tick"
                    }
                }
            },
            "3": {
                "Description": "Classic directional scanner.",
                "Ticks": 55,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 8,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 24,
                "Infos": {
                    "angleSpeed": {
                        "Label": "Angle speed",
                        "Key": null,
                        "MinimumValue": 5,
                        "MaximumValue": 5,
                        "Unit": "deg/tick"
                    },
                    "maximumRange": {
                        "Label": "Maximum range",
                        "Key": null,
                        "MinimumValue": 360,
                        "MaximumValue": 360,
                        "Unit": ""
                    },
                    "maximumWidth": {
                        "Label": "Maximum width",
                        "Key": null,
                        "MinimumValue": 90,
                        "MaximumValue": 90,
                        "Unit": "deg"
                    },
                    "rangeSpeed": {
                        "Label": "Range speed",
                        "Key": null,
                        "MinimumValue": 10,
                        "MaximumValue": 10,
                        "Unit": "/tick"
                    },
                    "widthSpeed": {
                        "Label": "Width speed",
                        "Key": null,
                        "MinimumValue": 2.5,
                        "MaximumValue": 2.5,
                        "Unit": "/tick"
                    }
                }
            },
            "4": {
                "Description": "Classic directional scanner.",
                "Ticks": 80,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 12,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 36,
                "Infos": {
                    "angleSpeed": {
                        "Label": "Angle speed",
                        "Key": null,
                        "MinimumValue": 5,
                        "MaximumValue": 5,
                        "Unit": "deg/tick"
                    },
                    "maximumRange": {
                        "Label": "Maximum range",
                        "Key": null,
                        "MinimumValue": 430,
                        "MaximumValue": 430,
                        "Unit": ""
                    },
                    "maximumWidth": {
                        "Label": "Maximum width",
                        "Key": null,
                        "MinimumValue": 90,
                        "MaximumValue": 90,
                        "Unit": "deg"
                    },
                    "rangeSpeed": {
                        "Label": "Range speed",
                        "Key": null,
                        "MinimumValue": 10,
                        "MaximumValue": 10,
                        "Unit": "/tick"
                    },
                    "widthSpeed": {
                        "Label": "Width speed",
                        "Key": null,
                        "MinimumValue": 2.5,
                        "MaximumValue": 2.5,
                        "Unit": "/tick"
                    }
                }
            },
            "5": {
                "Description": "Classic directional scanner.",
                "Ticks": 120,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 4,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 48,
                "Infos": {
                    "angleSpeed": {
                        "Label": "Angle speed",
                        "Key": null,
                        "MinimumValue": 5,
                        "MaximumValue": 5,
                        "Unit": "deg/tick"
                    },
                    "maximumRange": {
                        "Label": "Maximum range",
                        "Key": null,
                        "MinimumValue": 500,
                        "MaximumValue": 500,
                        "Unit": ""
                    },
                    "maximumWidth": {
                        "Label": "Maximum width",
                        "Key": null,
                        "MinimumValue": 90,
                        "MaximumValue": 90,
                        "Unit": "deg"
                    },
                    "rangeSpeed": {
                        "Label": "Range speed",
                        "Key": null,
                        "MinimumValue": 10,
                        "MaximumValue": 10,
                        "Unit": "/tick"
                    },
                    "widthSpeed": {
                        "Label": "Width speed",
                        "Key": null,
                        "MinimumValue": 2.5,
                        "MaximumValue": 2.5,
                        "Unit": "/tick"
                    }
                }
            }
        },
        "SecondaryScanner": {
            "0": {
                "Description": "Classic directional scanner.",
                "Ticks": 0,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "angleSpeed": {
                        "Label": "Angle speed",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "deg/tick"
                    },
                    "maximumRange": {
                        "Label": "Maximum range",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    },
                    "maximumWidth": {
                        "Label": "Maximum width",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "deg"
                    },
                    "rangeSpeed": {
                        "Label": "Range speed",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    },
                    "widthSpeed": {
                        "Label": "Width speed",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "1": {
                "Description": "Classic directional scanner.",
                "Ticks": 30,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 2,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 8,
                "Infos": {
                    "angleSpeed": {
                        "Label": "Angle speed",
                        "Key": null,
                        "MinimumValue": 5,
                        "MaximumValue": 5,
                        "Unit": "deg/tick"
                    },
                    "maximumRange": {
                        "Label": "Maximum range",
                        "Key": null,
                        "MinimumValue": 200,
                        "MaximumValue": 200,
                        "Unit": ""
                    },
                    "maximumWidth": {
                        "Label": "Maximum width",
                        "Key": null,
                        "MinimumValue": 60,
                        "MaximumValue": 60,
                        "Unit": "deg"
                    },
                    "rangeSpeed": {
                        "Label": "Range speed",
                        "Key": null,
                        "MinimumValue": 10,
                        "MaximumValue": 10,
                        "Unit": "/tick"
                    },
                    "widthSpeed": {
                        "Label": "Width speed",
                        "Key": null,
                        "MinimumValue": 2.5,
                        "MaximumValue": 2.5,
                        "Unit": "/tick"
                    }
                }
            },
            "2": {
                "Description": "Classic directional scanner.",
                "Ticks": 40,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 4,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 16,
                "Infos": {
                    "angleSpeed": {
                        "Label": "Angle speed",
                        "Key": null,
                        "MinimumValue": 5,
                        "MaximumValue": 5,
                        "Unit": "deg/tick"
                    },
                    "maximumRange": {
                        "Label": "Maximum range",
                        "Key": null,
                        "MinimumValue": 300,
                        "MaximumValue": 300,
                        "Unit": ""
                    },
                    "maximumWidth": {
                        "Label": "Maximum width",
                        "Key": null,
                        "MinimumValue": 90,
                        "MaximumValue": 90,
                        "Unit": "deg"
                    },
                    "rangeSpeed": {
                        "Label": "Range speed",
                        "Key": null,
                        "MinimumValue": 10,
                        "MaximumValue": 10,
                        "Unit": "/tick"
                    },
                    "widthSpeed": {
                        "Label": "Width speed",
                        "Key": null,
                        "MinimumValue": 2.5,
                        "MaximumValue": 2.5,
                        "Unit": "/tick"
                    }
                }
            },
            "3": {
                "Description": "Classic directional scanner.",
                "Ticks": 55,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 8,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 24,
                "Infos": {
                    "angleSpeed": {
                        "Label": "Angle speed",
                        "Key": null,
                        "MinimumValue": 5,
                        "MaximumValue": 5,
                        "Unit": "deg/tick"
                    },
                    "maximumRange": {
                        "Label": "Maximum range",
                        "Key": null,
                        "MinimumValue": 360,
                        "MaximumValue": 360,
                        "Unit": ""
                    },
                    "maximumWidth": {
                        "Label": "Maximum width",
                        "Key": null,
                        "MinimumValue": 90,
                        "MaximumValue": 90,
                        "Unit": "deg"
                    },
                    "rangeSpeed": {
                        "Label": "Range speed",
                        "Key": null,
                        "MinimumValue": 10,
                        "MaximumValue": 10,
                        "Unit": "/tick"
                    },
                    "widthSpeed": {
                        "Label": "Width speed",
                        "Key": null,
                        "MinimumValue": 2.5,
                        "MaximumValue": 2.5,
                        "Unit": "/tick"
                    }
                }
            },
            "4": {
                "Description": "Classic directional scanner.",
                "Ticks": 80,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 12,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 36,
                "Infos": {
                    "angleSpeed": {
                        "Label": "Angle speed",
                        "Key": null,
                        "MinimumValue": 5,
                        "MaximumValue": 5,
                        "Unit": "deg/tick"
                    },
                    "maximumRange": {
                        "Label": "Maximum range",
                        "Key": null,
                        "MinimumValue": 430,
                        "MaximumValue": 430,
                        "Unit": ""
                    },
                    "maximumWidth": {
                        "Label": "Maximum width",
                        "Key": null,
                        "MinimumValue": 90,
                        "MaximumValue": 90,
                        "Unit": "deg"
                    },
                    "rangeSpeed": {
                        "Label": "Range speed",
                        "Key": null,
                        "MinimumValue": 10,
                        "MaximumValue": 10,
                        "Unit": "/tick"
                    },
                    "widthSpeed": {
                        "Label": "Width speed",
                        "Key": null,
                        "MinimumValue": 2.5,
                        "MaximumValue": 2.5,
                        "Unit": "/tick"
                    }
                }
            },
            "5": {
                "Description": "Classic directional scanner.",
                "Ticks": 120,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 4,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 48,
                "Infos": {
                    "angleSpeed": {
                        "Label": "Angle speed",
                        "Key": null,
                        "MinimumValue": 5,
                        "MaximumValue": 5,
                        "Unit": "deg/tick"
                    },
                    "maximumRange": {
                        "Label": "Maximum range",
                        "Key": null,
                        "MinimumValue": 500,
                        "MaximumValue": 500,
                        "Unit": ""
                    },
                    "maximumWidth": {
                        "Label": "Maximum width",
                        "Key": null,
                        "MinimumValue": 90,
                        "MaximumValue": 90,
                        "Unit": "deg"
                    },
                    "rangeSpeed": {
                        "Label": "Range speed",
                        "Key": null,
                        "MinimumValue": 10,
                        "MaximumValue": 10,
                        "Unit": "/tick"
                    },
                    "widthSpeed": {
                        "Label": "Width speed",
                        "Key": null,
                        "MinimumValue": 2.5,
                        "MaximumValue": 2.5,
                        "Unit": "/tick"
                    }
                }
            }
        },
        "Railgun": {
            "0": {
                "Description": "Classic railgun.",
                "Ticks": 0,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "energyCost": {
                        "Label": "Energy cost",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    },
                    "metalCost": {
                        "Label": "Metal cost",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    },
                    "projectileLifetime": {
                        "Label": "Projectile lifetime",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "ticks"
                    },
                    "projectileSpeed": {
                        "Label": "Projectile speed",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    }
                }
            },
            "1": {
                "Description": "Classic railgun.",
                "Ticks": 40,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 12,
                "Silicon": 12,
                "Infos": {
                    "energyCost": {
                        "Label": "Energy cost",
                        "Key": null,
                        "MinimumValue": 300,
                        "MaximumValue": 300,
                        "Unit": ""
                    },
                    "metalCost": {
                        "Label": "Metal cost",
                        "Key": null,
                        "MinimumValue": 1,
                        "MaximumValue": 1,
                        "Unit": ""
                    },
                    "projectileLifetime": {
                        "Label": "Projectile lifetime",
                        "Key": null,
                        "MinimumValue": 250,
                        "MaximumValue": 250,
                        "Unit": "ticks"
                    },
                    "projectileSpeed": {
                        "Label": "Projectile speed",
                        "Key": null,
                        "MinimumValue": 4,
                        "MaximumValue": 4,
                        "Unit": ""
                    }
                }
            },
            "2": {
                "Description": "Classic railgun.",
                "Ticks": 70,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 20,
                "Silicon": 30,
                "Infos": {
                    "energyCost": {
                        "Label": "Energy cost",
                        "Key": null,
                        "MinimumValue": 300,
                        "MaximumValue": 300,
                        "Unit": ""
                    },
                    "metalCost": {
                        "Label": "Metal cost",
                        "Key": null,
                        "MinimumValue": 1,
                        "MaximumValue": 1,
                        "Unit": ""
                    },
                    "projectileLifetime": {
                        "Label": "Projectile lifetime",
                        "Key": null,
                        "MinimumValue": 250,
                        "MaximumValue": 250,
                        "Unit": "ticks"
                    },
                    "projectileSpeed": {
                        "Label": "Projectile speed",
                        "Key": null,
                        "MinimumValue": 5,
                        "MaximumValue": 5,
                        "Unit": ""
                    }
                }
            },
            "3": {
                "Description": "Classic railgun.",
                "Ticks": 110,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 32,
                "Silicon": 48,
                "Infos": {
                    "energyCost": {
                        "Label": "Energy cost",
                        "Key": null,
                        "MinimumValue": 300,
                        "MaximumValue": 300,
                        "Unit": ""
                    },
                    "metalCost": {
                        "Label": "Metal cost",
                        "Key": null,
                        "MinimumValue": 1,
                        "MaximumValue": 1,
                        "Unit": ""
                    },
                    "projectileLifetime": {
                        "Label": "Projectile lifetime",
                        "Key": null,
                        "MinimumValue": 250,
                        "MaximumValue": 250,
                        "Unit": "ticks"
                    },
                    "projectileSpeed": {
                        "Label": "Projectile speed",
                        "Key": null,
                        "MinimumValue": 6,
                        "MaximumValue": 6,
                        "Unit": ""
                    }
                }
            }
        },
        "ShotFabricator": {
            "0": {
                "Description": "Produces classic projectile ammunition over time.",
                "Ticks": 0,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum production rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum production rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "1": {
                "Description": "Produces classic projectile ammunition over time.",
                "Ticks": 30,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 8,
                "Metal": 0,
                "Silicon": 4,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum production rate",
                        "Key": null,
                        "MinimumValue": 0.012,
                        "MaximumValue": 0.012,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum production rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "2": {
                "Description": "Produces classic projectile ammunition over time.",
                "Ticks": 40,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 16,
                "Metal": 0,
                "Silicon": 8,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum production rate",
                        "Key": null,
                        "MinimumValue": 0.018,
                        "MaximumValue": 0.018,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum production rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "3": {
                "Description": "Produces classic projectile ammunition over time.",
                "Ticks": 55,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 24,
                "Metal": 0,
                "Silicon": 12,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum production rate",
                        "Key": null,
                        "MinimumValue": 0.025,
                        "MaximumValue": 0.025,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum production rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "4": {
                "Description": "Produces classic projectile ammunition over time.",
                "Ticks": 80,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 36,
                "Metal": 0,
                "Silicon": 18,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum production rate",
                        "Key": null,
                        "MinimumValue": 0.033,
                        "MaximumValue": 0.033,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum production rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "5": {
                "Description": "Produces classic projectile ammunition over time.",
                "Ticks": 120,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 48,
                "Metal": 0,
                "Silicon": 24,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum production rate",
                        "Key": null,
                        "MinimumValue": 0.042,
                        "MaximumValue": 0.042,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum production rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            }
        },
        "ShotLauncher": {
            "0": {
                "Description": "Configurable classic projectile launcher.",
                "Ticks": 0,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "maximumDamage": {
                        "Label": "Maximum damage",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    },
                    "maximumExplosionLoad": {
                        "Label": "Maximum explosion load",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    },
                    "maximumRelativeSpeed": {
                        "Label": "Maximum projectile speed",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    },
                    "maximumTicks": {
                        "Label": "Maximum lifetime",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "ticks"
                    },
                    "minimumDamage": {
                        "Label": "Minimum damage",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    },
                    "minimumExplosionLoad": {
                        "Label": "Minimum explosion load",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    },
                    "minimumRelativeSpeed": {
                        "Label": "Minimum projectile speed",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    },
                    "minimumTicks": {
                        "Label": "Minimum lifetime",
                        "Key": null,
                        "MinimumValue": 2,
                        "MaximumValue": 2,
                        "Unit": "ticks"
                    }
                }
            },
            "1": {
                "Description": "Configurable classic projectile launcher.",
                "Ticks": 25,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 4,
                "Hydrogen": 0,
                "Metal": 4,
                "Silicon": 0,
                "Infos": {
                    "maximumDamage": {
                        "Label": "Maximum damage",
                        "Key": null,
                        "MinimumValue": 16,
                        "MaximumValue": 16,
                        "Unit": ""
                    },
                    "maximumExplosionLoad": {
                        "Label": "Maximum explosion load",
                        "Key": null,
                        "MinimumValue": 20,
                        "MaximumValue": 20,
                        "Unit": ""
                    },
                    "maximumRelativeSpeed": {
                        "Label": "Maximum projectile speed",
                        "Key": null,
                        "MinimumValue": 2.2,
                        "MaximumValue": 2.2,
                        "Unit": ""
                    },
                    "maximumTicks": {
                        "Label": "Maximum lifetime",
                        "Key": null,
                        "MinimumValue": 100,
                        "MaximumValue": 100,
                        "Unit": "ticks"
                    },
                    "minimumDamage": {
                        "Label": "Minimum damage",
                        "Key": null,
                        "MinimumValue": 1,
                        "MaximumValue": 1,
                        "Unit": ""
                    },
                    "minimumExplosionLoad": {
                        "Label": "Minimum explosion load",
                        "Key": null,
                        "MinimumValue": 1,
                        "MaximumValue": 1,
                        "Unit": ""
                    },
                    "minimumRelativeSpeed": {
                        "Label": "Minimum projectile speed",
                        "Key": null,
                        "MinimumValue": 0.1,
                        "MaximumValue": 0.1,
                        "Unit": ""
                    },
                    "minimumTicks": {
                        "Label": "Minimum lifetime",
                        "Key": null,
                        "MinimumValue": 2,
                        "MaximumValue": 2,
                        "Unit": "ticks"
                    }
                }
            },
            "2": {
                "Description": "Configurable classic projectile launcher.",
                "Ticks": 35,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 8,
                "Hydrogen": 0,
                "Metal": 8,
                "Silicon": 0,
                "Infos": {
                    "maximumDamage": {
                        "Label": "Maximum damage",
                        "Key": null,
                        "MinimumValue": 20,
                        "MaximumValue": 20,
                        "Unit": ""
                    },
                    "maximumExplosionLoad": {
                        "Label": "Maximum explosion load",
                        "Key": null,
                        "MinimumValue": 20,
                        "MaximumValue": 20,
                        "Unit": ""
                    },
                    "maximumRelativeSpeed": {
                        "Label": "Maximum projectile speed",
                        "Key": null,
                        "MinimumValue": 2.8,
                        "MaximumValue": 2.8,
                        "Unit": ""
                    },
                    "maximumTicks": {
                        "Label": "Maximum lifetime",
                        "Key": null,
                        "MinimumValue": 100,
                        "MaximumValue": 100,
                        "Unit": "ticks"
                    },
                    "minimumDamage": {
                        "Label": "Minimum damage",
                        "Key": null,
                        "MinimumValue": 1,
                        "MaximumValue": 1,
                        "Unit": ""
                    },
                    "minimumExplosionLoad": {
                        "Label": "Minimum explosion load",
                        "Key": null,
                        "MinimumValue": 1,
                        "MaximumValue": 1,
                        "Unit": ""
                    },
                    "minimumRelativeSpeed": {
                        "Label": "Minimum projectile speed",
                        "Key": null,
                        "MinimumValue": 0.1,
                        "MaximumValue": 0.1,
                        "Unit": ""
                    },
                    "minimumTicks": {
                        "Label": "Minimum lifetime",
                        "Key": null,
                        "MinimumValue": 2,
                        "MaximumValue": 2,
                        "Unit": "ticks"
                    }
                }
            },
            "3": {
                "Description": "Configurable classic projectile launcher.",
                "Ticks": 50,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 16,
                "Hydrogen": 0,
                "Metal": 12,
                "Silicon": 0,
                "Infos": {
                    "maximumDamage": {
                        "Label": "Maximum damage",
                        "Key": null,
                        "MinimumValue": 24,
                        "MaximumValue": 24,
                        "Unit": ""
                    },
                    "maximumExplosionLoad": {
                        "Label": "Maximum explosion load",
                        "Key": null,
                        "MinimumValue": 20,
                        "MaximumValue": 20,
                        "Unit": ""
                    },
                    "maximumRelativeSpeed": {
                        "Label": "Maximum projectile speed",
                        "Key": null,
                        "MinimumValue": 3.4,
                        "MaximumValue": 3.4,
                        "Unit": ""
                    },
                    "maximumTicks": {
                        "Label": "Maximum lifetime",
                        "Key": null,
                        "MinimumValue": 100,
                        "MaximumValue": 100,
                        "Unit": "ticks"
                    },
                    "minimumDamage": {
                        "Label": "Minimum damage",
                        "Key": null,
                        "MinimumValue": 1,
                        "MaximumValue": 1,
                        "Unit": ""
                    },
                    "minimumExplosionLoad": {
                        "Label": "Minimum explosion load",
                        "Key": null,
                        "MinimumValue": 1,
                        "MaximumValue": 1,
                        "Unit": ""
                    },
                    "minimumRelativeSpeed": {
                        "Label": "Minimum projectile speed",
                        "Key": null,
                        "MinimumValue": 0.1,
                        "MaximumValue": 0.1,
                        "Unit": ""
                    },
                    "minimumTicks": {
                        "Label": "Minimum lifetime",
                        "Key": null,
                        "MinimumValue": 2,
                        "MaximumValue": 2,
                        "Unit": "ticks"
                    }
                }
            },
            "4": {
                "Description": "Configurable classic projectile launcher.",
                "Ticks": 75,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 32,
                "Hydrogen": 0,
                "Metal": 18,
                "Silicon": 0,
                "Infos": {
                    "maximumDamage": {
                        "Label": "Maximum damage",
                        "Key": null,
                        "MinimumValue": 28,
                        "MaximumValue": 28,
                        "Unit": ""
                    },
                    "maximumExplosionLoad": {
                        "Label": "Maximum explosion load",
                        "Key": null,
                        "MinimumValue": 20,
                        "MaximumValue": 20,
                        "Unit": ""
                    },
                    "maximumRelativeSpeed": {
                        "Label": "Maximum projectile speed",
                        "Key": null,
                        "MinimumValue": 4,
                        "MaximumValue": 4,
                        "Unit": ""
                    },
                    "maximumTicks": {
                        "Label": "Maximum lifetime",
                        "Key": null,
                        "MinimumValue": 100,
                        "MaximumValue": 100,
                        "Unit": "ticks"
                    },
                    "minimumDamage": {
                        "Label": "Minimum damage",
                        "Key": null,
                        "MinimumValue": 1,
                        "MaximumValue": 1,
                        "Unit": ""
                    },
                    "minimumExplosionLoad": {
                        "Label": "Minimum explosion load",
                        "Key": null,
                        "MinimumValue": 1,
                        "MaximumValue": 1,
                        "Unit": ""
                    },
                    "minimumRelativeSpeed": {
                        "Label": "Minimum projectile speed",
                        "Key": null,
                        "MinimumValue": 0.1,
                        "MaximumValue": 0.1,
                        "Unit": ""
                    },
                    "minimumTicks": {
                        "Label": "Minimum lifetime",
                        "Key": null,
                        "MinimumValue": 2,
                        "MaximumValue": 2,
                        "Unit": "ticks"
                    }
                }
            },
            "5": {
                "Description": "Configurable classic projectile launcher.",
                "Ticks": 110,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 48,
                "Hydrogen": 0,
                "Metal": 24,
                "Silicon": 0,
                "Infos": {
                    "maximumDamage": {
                        "Label": "Maximum damage",
                        "Key": null,
                        "MinimumValue": 32,
                        "MaximumValue": 32,
                        "Unit": ""
                    },
                    "maximumExplosionLoad": {
                        "Label": "Maximum explosion load",
                        "Key": null,
                        "MinimumValue": 20,
                        "MaximumValue": 20,
                        "Unit": ""
                    },
                    "maximumRelativeSpeed": {
                        "Label": "Maximum projectile speed",
                        "Key": null,
                        "MinimumValue": 4.8,
                        "MaximumValue": 4.8,
                        "Unit": ""
                    },
                    "maximumTicks": {
                        "Label": "Maximum lifetime",
                        "Key": null,
                        "MinimumValue": 100,
                        "MaximumValue": 100,
                        "Unit": "ticks"
                    },
                    "minimumDamage": {
                        "Label": "Minimum damage",
                        "Key": null,
                        "MinimumValue": 1,
                        "MaximumValue": 1,
                        "Unit": ""
                    },
                    "minimumExplosionLoad": {
                        "Label": "Minimum explosion load",
                        "Key": null,
                        "MinimumValue": 1,
                        "MaximumValue": 1,
                        "Unit": ""
                    },
                    "minimumRelativeSpeed": {
                        "Label": "Minimum projectile speed",
                        "Key": null,
                        "MinimumValue": 0.1,
                        "MaximumValue": 0.1,
                        "Unit": ""
                    },
                    "minimumTicks": {
                        "Label": "Minimum lifetime",
                        "Key": null,
                        "MinimumValue": 2,
                        "MaximumValue": 2,
                        "Unit": "ticks"
                    }
                }
            }
        },
        "ShotMagazine": {
            "0": {
                "Description": "Stores classic projectile ammunition.",
                "Ticks": 0,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "maximumShots": {
                        "Label": "Maximum shots",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    },
                    "startingShots": {
                        "Label": "Starting shots",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    }
                }
            },
            "1": {
                "Description": "Stores classic projectile ammunition.",
                "Ticks": 20,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 2,
                "Hydrogen": 0,
                "Metal": 6,
                "Silicon": 0,
                "Infos": {
                    "maximumShots": {
                        "Label": "Maximum shots",
                        "Key": null,
                        "MinimumValue": 4,
                        "MaximumValue": 4,
                        "Unit": ""
                    },
                    "startingShots": {
                        "Label": "Starting shots",
                        "Key": null,
                        "MinimumValue": 2,
                        "MaximumValue": 2,
                        "Unit": ""
                    }
                }
            },
            "2": {
                "Description": "Stores classic projectile ammunition.",
                "Ticks": 30,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 4,
                "Hydrogen": 0,
                "Metal": 12,
                "Silicon": 0,
                "Infos": {
                    "maximumShots": {
                        "Label": "Maximum shots",
                        "Key": null,
                        "MinimumValue": 8,
                        "MaximumValue": 8,
                        "Unit": ""
                    },
                    "startingShots": {
                        "Label": "Starting shots",
                        "Key": null,
                        "MinimumValue": 4,
                        "MaximumValue": 4,
                        "Unit": ""
                    }
                }
            },
            "3": {
                "Description": "Stores classic projectile ammunition.",
                "Ticks": 45,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 12,
                "Hydrogen": 0,
                "Metal": 20,
                "Silicon": 0,
                "Infos": {
                    "maximumShots": {
                        "Label": "Maximum shots",
                        "Key": null,
                        "MinimumValue": 12,
                        "MaximumValue": 12,
                        "Unit": ""
                    },
                    "startingShots": {
                        "Label": "Starting shots",
                        "Key": null,
                        "MinimumValue": 6,
                        "MaximumValue": 6,
                        "Unit": ""
                    }
                }
            },
            "4": {
                "Description": "Stores classic projectile ammunition.",
                "Ticks": 70,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 32,
                "Hydrogen": 0,
                "Metal": 32,
                "Silicon": 0,
                "Infos": {
                    "maximumShots": {
                        "Label": "Maximum shots",
                        "Key": null,
                        "MinimumValue": 18,
                        "MaximumValue": 18,
                        "Unit": ""
                    },
                    "startingShots": {
                        "Label": "Starting shots",
                        "Key": null,
                        "MinimumValue": 9,
                        "MaximumValue": 9,
                        "Unit": ""
                    }
                }
            },
            "5": {
                "Description": "Stores classic projectile ammunition.",
                "Ticks": 105,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 48,
                "Hydrogen": 0,
                "Metal": 48,
                "Silicon": 0,
                "Infos": {
                    "maximumShots": {
                        "Label": "Maximum shots",
                        "Key": null,
                        "MinimumValue": 24,
                        "MaximumValue": 24,
                        "Unit": ""
                    },
                    "startingShots": {
                        "Label": "Starting shots",
                        "Key": null,
                        "MinimumValue": 12,
                        "MaximumValue": 12,
                        "Unit": ""
                    }
                }
            }
        },
        "Engine": {
            "0": {
                "Description": "Provides thrust for classic ships.",
                "Ticks": 0,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "maximumThrust": {
                        "Label": "Maximum thrust",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "1": {
                "Description": "Provides thrust for classic ships.",
                "Ticks": 30,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 8,
                "Metal": 6,
                "Silicon": 0,
                "Infos": {
                    "maximumThrust": {
                        "Label": "Maximum thrust",
                        "Key": null,
                        "MinimumValue": 0.041431915,
                        "MaximumValue": 0.041431915,
                        "Unit": "/tick"
                    }
                }
            },
            "2": {
                "Description": "Provides thrust for classic ships.",
                "Ticks": 40,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 16,
                "Metal": 10,
                "Silicon": 0,
                "Infos": {
                    "maximumThrust": {
                        "Label": "Maximum thrust",
                        "Key": null,
                        "MinimumValue": 0.059166644,
                        "MaximumValue": 0.059166644,
                        "Unit": "/tick"
                    }
                }
            },
            "3": {
                "Description": "Provides thrust for classic ships.",
                "Ticks": 55,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 24,
                "Metal": 16,
                "Silicon": 0,
                "Infos": {
                    "maximumThrust": {
                        "Label": "Maximum thrust",
                        "Key": null,
                        "MinimumValue": 0.07748923,
                        "MaximumValue": 0.07748923,
                        "Unit": "/tick"
                    }
                }
            },
            "4": {
                "Description": "Provides thrust for classic ships.",
                "Ticks": 80,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 36,
                "Metal": 24,
                "Silicon": 0,
                "Infos": {
                    "maximumThrust": {
                        "Label": "Maximum thrust",
                        "Key": null,
                        "MinimumValue": 0.09636913,
                        "MaximumValue": 0.09636913,
                        "Unit": "/tick"
                    }
                }
            },
            "5": {
                "Description": "Provides thrust for classic ships.",
                "Ticks": 120,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 48,
                "Metal": 32,
                "Silicon": 0,
                "Infos": {
                    "maximumThrust": {
                        "Label": "Maximum thrust",
                        "Key": null,
                        "MinimumValue": 0.11577536,
                        "MaximumValue": 0.11577536,
                        "Unit": "/tick"
                    }
                }
            }
        },
        "InterceptorFabricator": {
            "0": {
                "Description": "Produces classic interceptor ammunition over time.",
                "Ticks": 0,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum production rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum production rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "1": {
                "Description": "Produces classic interceptor ammunition over time.",
                "Ticks": 30,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 6,
                "Metal": 0,
                "Silicon": 6,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum production rate",
                        "Key": null,
                        "MinimumValue": 0.01,
                        "MaximumValue": 0.01,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum production rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "2": {
                "Description": "Produces classic interceptor ammunition over time.",
                "Ticks": 40,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 12,
                "Metal": 0,
                "Silicon": 12,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum production rate",
                        "Key": null,
                        "MinimumValue": 0.018,
                        "MaximumValue": 0.018,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum production rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "3": {
                "Description": "Produces classic interceptor ammunition over time.",
                "Ticks": 55,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 20,
                "Metal": 0,
                "Silicon": 20,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum production rate",
                        "Key": null,
                        "MinimumValue": 0.03,
                        "MaximumValue": 0.03,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum production rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "4": {
                "Description": "Produces classic interceptor ammunition over time.",
                "Ticks": 80,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 32,
                "Metal": 0,
                "Silicon": 32,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum production rate",
                        "Key": null,
                        "MinimumValue": 0.046,
                        "MaximumValue": 0.046,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum production rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "5": {
                "Description": "Produces classic interceptor ammunition over time.",
                "Ticks": 120,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 48,
                "Metal": 0,
                "Silicon": 48,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum production rate",
                        "Key": null,
                        "MinimumValue": 0.068,
                        "MaximumValue": 0.068,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum production rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            }
        },
        "InterceptorLauncher": {
            "0": {
                "Description": "Classic anti-projectile interceptor launcher.",
                "Ticks": 0,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "fixedDamage": {
                        "Label": "Fixed damage",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    },
                    "fixedExplosionLoad": {
                        "Label": "Fixed explosion load",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    },
                    "maximumRelativeSpeed": {
                        "Label": "Maximum projectile speed",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    },
                    "ticks": {
                        "Label": "Lifetime",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "ticks"
                    }
                }
            },
            "1": {
                "Description": "Classic anti-projectile interceptor launcher.",
                "Ticks": 30,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 6,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 12,
                "Infos": {
                    "fixedDamage": {
                        "Label": "Fixed damage",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    },
                    "fixedExplosionLoad": {
                        "Label": "Fixed explosion load",
                        "Key": null,
                        "MinimumValue": 25,
                        "MaximumValue": 25,
                        "Unit": ""
                    },
                    "maximumRelativeSpeed": {
                        "Label": "Maximum projectile speed",
                        "Key": null,
                        "MinimumValue": 4,
                        "MaximumValue": 4,
                        "Unit": ""
                    },
                    "ticks": {
                        "Label": "Lifetime",
                        "Key": null,
                        "MinimumValue": 120,
                        "MaximumValue": 120,
                        "Unit": "ticks"
                    }
                }
            },
            "2": {
                "Description": "Classic anti-projectile interceptor launcher.",
                "Ticks": 55,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 12,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 24,
                "Infos": {
                    "fixedDamage": {
                        "Label": "Fixed damage",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    },
                    "fixedExplosionLoad": {
                        "Label": "Fixed explosion load",
                        "Key": null,
                        "MinimumValue": 25,
                        "MaximumValue": 25,
                        "Unit": ""
                    },
                    "maximumRelativeSpeed": {
                        "Label": "Maximum projectile speed",
                        "Key": null,
                        "MinimumValue": 6,
                        "MaximumValue": 6,
                        "Unit": ""
                    },
                    "ticks": {
                        "Label": "Lifetime",
                        "Key": null,
                        "MinimumValue": 120,
                        "MaximumValue": 120,
                        "Unit": "ticks"
                    }
                }
            }
        },
        "InterceptorMagazine": {
            "0": {
                "Description": "Stores classic interceptor ammunition.",
                "Ticks": 0,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "maximumShots": {
                        "Label": "Maximum shots",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    },
                    "startingShots": {
                        "Label": "Starting shots",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    }
                }
            },
            "1": {
                "Description": "Stores classic interceptor ammunition.",
                "Ticks": 20,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 2,
                "Hydrogen": 0,
                "Metal": 4,
                "Silicon": 0,
                "Infos": {
                    "maximumShots": {
                        "Label": "Maximum shots",
                        "Key": null,
                        "MinimumValue": 6,
                        "MaximumValue": 6,
                        "Unit": ""
                    },
                    "startingShots": {
                        "Label": "Starting shots",
                        "Key": null,
                        "MinimumValue": 3,
                        "MaximumValue": 3,
                        "Unit": ""
                    }
                }
            },
            "2": {
                "Description": "Stores classic interceptor ammunition.",
                "Ticks": 30,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 4,
                "Hydrogen": 0,
                "Metal": 8,
                "Silicon": 0,
                "Infos": {
                    "maximumShots": {
                        "Label": "Maximum shots",
                        "Key": null,
                        "MinimumValue": 12,
                        "MaximumValue": 12,
                        "Unit": ""
                    },
                    "startingShots": {
                        "Label": "Starting shots",
                        "Key": null,
                        "MinimumValue": 6,
                        "MaximumValue": 6,
                        "Unit": ""
                    }
                }
            },
            "3": {
                "Description": "Stores classic interceptor ammunition.",
                "Ticks": 45,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 12,
                "Hydrogen": 0,
                "Metal": 16,
                "Silicon": 0,
                "Infos": {
                    "maximumShots": {
                        "Label": "Maximum shots",
                        "Key": null,
                        "MinimumValue": 20,
                        "MaximumValue": 20,
                        "Unit": ""
                    },
                    "startingShots": {
                        "Label": "Starting shots",
                        "Key": null,
                        "MinimumValue": 10,
                        "MaximumValue": 10,
                        "Unit": ""
                    }
                }
            },
            "4": {
                "Description": "Stores classic interceptor ammunition.",
                "Ticks": 70,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 32,
                "Hydrogen": 0,
                "Metal": 24,
                "Silicon": 0,
                "Infos": {
                    "maximumShots": {
                        "Label": "Maximum shots",
                        "Key": null,
                        "MinimumValue": 32,
                        "MaximumValue": 32,
                        "Unit": ""
                    },
                    "startingShots": {
                        "Label": "Starting shots",
                        "Key": null,
                        "MinimumValue": 16,
                        "MaximumValue": 16,
                        "Unit": ""
                    }
                }
            },
            "5": {
                "Description": "Stores classic interceptor ammunition.",
                "Ticks": 105,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 48,
                "Hydrogen": 0,
                "Metal": 32,
                "Silicon": 0,
                "Infos": {
                    "maximumShots": {
                        "Label": "Maximum shots",
                        "Key": null,
                        "MinimumValue": 48,
                        "MaximumValue": 48,
                        "Unit": ""
                    },
                    "startingShots": {
                        "Label": "Starting shots",
                        "Key": null,
                        "MinimumValue": 24,
                        "MaximumValue": 24,
                        "Unit": ""
                    }
                }
            }
        },
        "JumpDrive": {
            "0": {
                "Description": "Allows wormhole jumps.",
                "Ticks": 0,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "energyCost": {
                        "Label": "Jump energy cost",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    }
                }
            },
            "1": {
                "Description": "Allows wormhole jumps.",
                "Ticks": 70,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 4,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 24,
                "Infos": {
                    "energyCost": {
                        "Label": "Jump energy cost",
                        "Key": null,
                        "MinimumValue": 6000,
                        "MaximumValue": 6000,
                        "Unit": ""
                    }
                }
            }
        },
        "NebulaCollector": {
            "0": {
                "Description": "Collects nebula matter at direct contact.",
                "Ticks": 0,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum collection rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum collection rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "1": {
                "Description": "Collects nebula matter at direct contact.",
                "Ticks": 30,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 6,
                "Metal": 0,
                "Silicon": 8,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum collection rate",
                        "Key": null,
                        "MinimumValue": 0.015,
                        "MaximumValue": 0.015,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum collection rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "2": {
                "Description": "Collects nebula matter at direct contact.",
                "Ticks": 40,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 12,
                "Metal": 0,
                "Silicon": 16,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum collection rate",
                        "Key": null,
                        "MinimumValue": 0.022,
                        "MaximumValue": 0.022,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum collection rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "3": {
                "Description": "Collects nebula matter at direct contact.",
                "Ticks": 55,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 18,
                "Metal": 0,
                "Silicon": 24,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum collection rate",
                        "Key": null,
                        "MinimumValue": 0.031,
                        "MaximumValue": 0.031,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum collection rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "4": {
                "Description": "Collects nebula matter at direct contact.",
                "Ticks": 80,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 30,
                "Metal": 0,
                "Silicon": 36,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum collection rate",
                        "Key": null,
                        "MinimumValue": 0.042,
                        "MaximumValue": 0.042,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum collection rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "5": {
                "Description": "Collects nebula matter at direct contact.",
                "Ticks": 120,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 42,
                "Metal": 0,
                "Silicon": 48,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum collection rate",
                        "Key": null,
                        "MinimumValue": 0.055,
                        "MaximumValue": 0.055,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum collection rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            }
        },
        "Armor": {
            "0": {
                "Description": "Reduces incoming hull damage.",
                "Ticks": 0,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "reduction": {
                        "Label": "Damage reduction",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    }
                }
            },
            "1": {
                "Description": "Reduces incoming hull damage.",
                "Ticks": 30,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 6,
                "Hydrogen": 0,
                "Metal": 6,
                "Silicon": 0,
                "Infos": {
                    "reduction": {
                        "Label": "Damage reduction",
                        "Key": null,
                        "MinimumValue": 1,
                        "MaximumValue": 1,
                        "Unit": ""
                    }
                }
            },
            "2": {
                "Description": "Reduces incoming hull damage.",
                "Ticks": 40,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 12,
                "Hydrogen": 0,
                "Metal": 12,
                "Silicon": 0,
                "Infos": {
                    "reduction": {
                        "Label": "Damage reduction",
                        "Key": null,
                        "MinimumValue": 2,
                        "MaximumValue": 2,
                        "Unit": ""
                    }
                }
            },
            "3": {
                "Description": "Reduces incoming hull damage.",
                "Ticks": 55,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 20,
                "Hydrogen": 0,
                "Metal": 18,
                "Silicon": 0,
                "Infos": {
                    "reduction": {
                        "Label": "Damage reduction",
                        "Key": null,
                        "MinimumValue": 3,
                        "MaximumValue": 3,
                        "Unit": ""
                    }
                }
            },
            "4": {
                "Description": "Reduces incoming hull damage.",
                "Ticks": 80,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 32,
                "Hydrogen": 0,
                "Metal": 24,
                "Silicon": 0,
                "Infos": {
                    "reduction": {
                        "Label": "Damage reduction",
                        "Key": null,
                        "MinimumValue": 4,
                        "MaximumValue": 4,
                        "Unit": ""
                    }
                }
            },
            "5": {
                "Description": "Reduces incoming hull damage.",
                "Ticks": 120,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 48,
                "Hydrogen": 0,
                "Metal": 30,
                "Silicon": 0,
                "Infos": {
                    "reduction": {
                        "Label": "Damage reduction",
                        "Key": null,
                        "MinimumValue": 5,
                        "MaximumValue": 5,
                        "Unit": ""
                    }
                }
            }
        },
        "Cargo": {
            "0": {
                "Description": "Stores resources and nebula cargo.",
                "Ticks": 0,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "maximumCarbon": {
                        "Label": "Maximum carbon",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    },
                    "maximumHydrogen": {
                        "Label": "Maximum hydrogen",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    },
                    "maximumMetal": {
                        "Label": "Maximum metal",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    },
                    "maximumNebula": {
                        "Label": "Maximum nebula",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    },
                    "maximumSilicon": {
                        "Label": "Maximum silicon",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    }
                }
            },
            "1": {
                "Description": "Stores resources and nebula cargo.",
                "Ticks": 30,
                "Energy": 4000,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "maximumCarbon": {
                        "Label": "Maximum carbon",
                        "Key": null,
                        "MinimumValue": 12,
                        "MaximumValue": 12,
                        "Unit": ""
                    },
                    "maximumHydrogen": {
                        "Label": "Maximum hydrogen",
                        "Key": null,
                        "MinimumValue": 12,
                        "MaximumValue": 12,
                        "Unit": ""
                    },
                    "maximumMetal": {
                        "Label": "Maximum metal",
                        "Key": null,
                        "MinimumValue": 250,
                        "MaximumValue": 250,
                        "Unit": ""
                    },
                    "maximumNebula": {
                        "Label": "Maximum nebula",
                        "Key": null,
                        "MinimumValue": 16,
                        "MaximumValue": 16,
                        "Unit": ""
                    },
                    "maximumSilicon": {
                        "Label": "Maximum silicon",
                        "Key": null,
                        "MinimumValue": 12,
                        "MaximumValue": 12,
                        "Unit": ""
                    }
                }
            },
            "2": {
                "Description": "Stores resources and nebula cargo.",
                "Ticks": 40,
                "Energy": 7000,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "maximumCarbon": {
                        "Label": "Maximum carbon",
                        "Key": null,
                        "MinimumValue": 20,
                        "MaximumValue": 20,
                        "Unit": ""
                    },
                    "maximumHydrogen": {
                        "Label": "Maximum hydrogen",
                        "Key": null,
                        "MinimumValue": 20,
                        "MaximumValue": 20,
                        "Unit": ""
                    },
                    "maximumMetal": {
                        "Label": "Maximum metal",
                        "Key": null,
                        "MinimumValue": 500,
                        "MaximumValue": 500,
                        "Unit": ""
                    },
                    "maximumNebula": {
                        "Label": "Maximum nebula",
                        "Key": null,
                        "MinimumValue": 24,
                        "MaximumValue": 24,
                        "Unit": ""
                    },
                    "maximumSilicon": {
                        "Label": "Maximum silicon",
                        "Key": null,
                        "MinimumValue": 20,
                        "MaximumValue": 20,
                        "Unit": ""
                    }
                }
            },
            "3": {
                "Description": "Stores resources and nebula cargo.",
                "Ticks": 55,
                "Energy": 11000,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "maximumCarbon": {
                        "Label": "Maximum carbon",
                        "Key": null,
                        "MinimumValue": 30,
                        "MaximumValue": 30,
                        "Unit": ""
                    },
                    "maximumHydrogen": {
                        "Label": "Maximum hydrogen",
                        "Key": null,
                        "MinimumValue": 30,
                        "MaximumValue": 30,
                        "Unit": ""
                    },
                    "maximumMetal": {
                        "Label": "Maximum metal",
                        "Key": null,
                        "MinimumValue": 750,
                        "MaximumValue": 750,
                        "Unit": ""
                    },
                    "maximumNebula": {
                        "Label": "Maximum nebula",
                        "Key": null,
                        "MinimumValue": 36,
                        "MaximumValue": 36,
                        "Unit": ""
                    },
                    "maximumSilicon": {
                        "Label": "Maximum silicon",
                        "Key": null,
                        "MinimumValue": 30,
                        "MaximumValue": 30,
                        "Unit": ""
                    }
                }
            },
            "4": {
                "Description": "Stores resources and nebula cargo.",
                "Ticks": 80,
                "Energy": 17000,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "maximumCarbon": {
                        "Label": "Maximum carbon",
                        "Key": null,
                        "MinimumValue": 42,
                        "MaximumValue": 42,
                        "Unit": ""
                    },
                    "maximumHydrogen": {
                        "Label": "Maximum hydrogen",
                        "Key": null,
                        "MinimumValue": 42,
                        "MaximumValue": 42,
                        "Unit": ""
                    },
                    "maximumMetal": {
                        "Label": "Maximum metal",
                        "Key": null,
                        "MinimumValue": 1000,
                        "MaximumValue": 1000,
                        "Unit": ""
                    },
                    "maximumNebula": {
                        "Label": "Maximum nebula",
                        "Key": null,
                        "MinimumValue": 50,
                        "MaximumValue": 50,
                        "Unit": ""
                    },
                    "maximumSilicon": {
                        "Label": "Maximum silicon",
                        "Key": null,
                        "MinimumValue": 42,
                        "MaximumValue": 42,
                        "Unit": ""
                    }
                }
            },
            "5": {
                "Description": "Stores resources and nebula cargo.",
                "Ticks": 120,
                "Energy": 26000,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "maximumCarbon": {
                        "Label": "Maximum carbon",
                        "Key": null,
                        "MinimumValue": 56,
                        "MaximumValue": 56,
                        "Unit": ""
                    },
                    "maximumHydrogen": {
                        "Label": "Maximum hydrogen",
                        "Key": null,
                        "MinimumValue": 56,
                        "MaximumValue": 56,
                        "Unit": ""
                    },
                    "maximumMetal": {
                        "Label": "Maximum metal",
                        "Key": null,
                        "MinimumValue": 1250,
                        "MaximumValue": 1250,
                        "Unit": ""
                    },
                    "maximumNebula": {
                        "Label": "Maximum nebula",
                        "Key": null,
                        "MinimumValue": 68,
                        "MaximumValue": 68,
                        "Unit": ""
                    },
                    "maximumSilicon": {
                        "Label": "Maximum silicon",
                        "Key": null,
                        "MinimumValue": 56,
                        "MaximumValue": 56,
                        "Unit": ""
                    }
                }
            }
        },
        "EnergyBattery": {
            "0": {
                "Description": "Stores regular ship energy.",
                "Ticks": 0,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum capacity",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    }
                }
            },
            "1": {
                "Description": "Stores regular ship energy.",
                "Ticks": 25,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 6,
                "Silicon": 4,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum capacity",
                        "Key": null,
                        "MinimumValue": 14000,
                        "MaximumValue": 14000,
                        "Unit": ""
                    }
                }
            },
            "2": {
                "Description": "Stores regular ship energy.",
                "Ticks": 30,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 8,
                "Silicon": 6,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum capacity",
                        "Key": null,
                        "MinimumValue": 20000,
                        "MaximumValue": 20000,
                        "Unit": ""
                    }
                }
            },
            "3": {
                "Description": "Stores regular ship energy.",
                "Ticks": 35,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 10,
                "Silicon": 8,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum capacity",
                        "Key": null,
                        "MinimumValue": 27000,
                        "MaximumValue": 27000,
                        "Unit": ""
                    }
                }
            },
            "4": {
                "Description": "Stores regular ship energy.",
                "Ticks": 45,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 14,
                "Silicon": 12,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum capacity",
                        "Key": null,
                        "MinimumValue": 35000,
                        "MaximumValue": 35000,
                        "Unit": ""
                    }
                }
            },
            "5": {
                "Description": "Stores regular ship energy.",
                "Ticks": 60,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 20,
                "Silicon": 18,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum capacity",
                        "Key": null,
                        "MinimumValue": 44000,
                        "MaximumValue": 44000,
                        "Unit": ""
                    }
                }
            },
            "6": {
                "Description": "Stores regular ship energy.",
                "Ticks": 75,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 28,
                "Silicon": 24,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum capacity",
                        "Key": null,
                        "MinimumValue": 54000,
                        "MaximumValue": 54000,
                        "Unit": ""
                    }
                }
            },
            "7": {
                "Description": "Stores regular ship energy.",
                "Ticks": 90,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 36,
                "Silicon": 32,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum capacity",
                        "Key": null,
                        "MinimumValue": 65000,
                        "MaximumValue": 65000,
                        "Unit": ""
                    }
                }
            },
            "8": {
                "Description": "Stores regular ship energy.",
                "Ticks": 110,
                "Energy": 0,
                "Ions": 2,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 48,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum capacity",
                        "Key": null,
                        "MinimumValue": 77000,
                        "MaximumValue": 77000,
                        "Unit": ""
                    }
                }
            },
            "9": {
                "Description": "Stores regular ship energy.",
                "Ticks": 130,
                "Energy": 0,
                "Ions": 4,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 56,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum capacity",
                        "Key": null,
                        "MinimumValue": 90000,
                        "MaximumValue": 90000,
                        "Unit": ""
                    }
                }
            }
        },
        "EnergyCell": {
            "0": {
                "Description": "Collects regular energy from stars.",
                "Ticks": 0,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "efficiency": {
                        "Label": "Efficiency",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    }
                }
            },
            "1": {
                "Description": "Collects regular energy from stars.",
                "Ticks": 30,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 4,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 8,
                "Infos": {
                    "efficiency": {
                        "Label": "Efficiency",
                        "Key": null,
                        "MinimumValue": 0.25,
                        "MaximumValue": 0.25,
                        "Unit": ""
                    }
                }
            },
            "2": {
                "Description": "Collects regular energy from stars.",
                "Ticks": 40,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 8,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 16,
                "Infos": {
                    "efficiency": {
                        "Label": "Efficiency",
                        "Key": null,
                        "MinimumValue": 0.4,
                        "MaximumValue": 0.4,
                        "Unit": ""
                    }
                }
            },
            "3": {
                "Description": "Collects regular energy from stars.",
                "Ticks": 55,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 12,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 24,
                "Infos": {
                    "efficiency": {
                        "Label": "Efficiency",
                        "Key": null,
                        "MinimumValue": 0.55,
                        "MaximumValue": 0.55,
                        "Unit": ""
                    }
                }
            },
            "4": {
                "Description": "Collects regular energy from stars.",
                "Ticks": 80,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 18,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 36,
                "Infos": {
                    "efficiency": {
                        "Label": "Efficiency",
                        "Key": null,
                        "MinimumValue": 0.75,
                        "MaximumValue": 0.75,
                        "Unit": ""
                    }
                }
            },
            "5": {
                "Description": "Collects regular energy from stars.",
                "Ticks": 120,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 24,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 48,
                "Infos": {
                    "efficiency": {
                        "Label": "Efficiency",
                        "Key": null,
                        "MinimumValue": 1,
                        "MaximumValue": 1,
                        "Unit": ""
                    }
                }
            }
        },
        "Hull": {
            "0": {
                "Description": "Defines hull hit points.",
                "Ticks": 0,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum hull",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    }
                }
            },
            "1": {
                "Description": "Defines hull hit points.",
                "Ticks": 40,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 8,
                "Hydrogen": 0,
                "Metal": 8,
                "Silicon": 0,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum hull",
                        "Key": null,
                        "MinimumValue": 35,
                        "MaximumValue": 35,
                        "Unit": ""
                    }
                }
            },
            "2": {
                "Description": "Defines hull hit points.",
                "Ticks": 55,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 16,
                "Hydrogen": 0,
                "Metal": 16,
                "Silicon": 0,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum hull",
                        "Key": null,
                        "MinimumValue": 50,
                        "MaximumValue": 50,
                        "Unit": ""
                    }
                }
            },
            "3": {
                "Description": "Defines hull hit points.",
                "Ticks": 75,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 24,
                "Hydrogen": 0,
                "Metal": 24,
                "Silicon": 0,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum hull",
                        "Key": null,
                        "MinimumValue": 70,
                        "MaximumValue": 70,
                        "Unit": ""
                    }
                }
            },
            "4": {
                "Description": "Defines hull hit points.",
                "Ticks": 105,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 36,
                "Hydrogen": 0,
                "Metal": 36,
                "Silicon": 0,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum hull",
                        "Key": null,
                        "MinimumValue": 90,
                        "MaximumValue": 90,
                        "Unit": ""
                    }
                }
            },
            "5": {
                "Description": "Defines hull hit points.",
                "Ticks": 145,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 48,
                "Hydrogen": 0,
                "Metal": 48,
                "Silicon": 0,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum hull",
                        "Key": null,
                        "MinimumValue": 120,
                        "MaximumValue": 120,
                        "Unit": ""
                    }
                }
            }
        },
        "IonBattery": {
            "0": {
                "Description": "Stores ions for advanced subsystems.",
                "Ticks": 0,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum capacity",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    }
                }
            },
            "1": {
                "Description": "Stores ions for advanced subsystems.",
                "Ticks": 30,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 4,
                "Silicon": 0,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum capacity",
                        "Key": null,
                        "MinimumValue": 1000,
                        "MaximumValue": 1000,
                        "Unit": ""
                    }
                }
            },
            "2": {
                "Description": "Stores ions for advanced subsystems.",
                "Ticks": 40,
                "Energy": 0,
                "Ions": 2,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 6,
                "Silicon": 0,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum capacity",
                        "Key": null,
                        "MinimumValue": 1500,
                        "MaximumValue": 1500,
                        "Unit": ""
                    }
                }
            },
            "3": {
                "Description": "Stores ions for advanced subsystems.",
                "Ticks": 55,
                "Energy": 0,
                "Ions": 4,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 8,
                "Silicon": 0,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum capacity",
                        "Key": null,
                        "MinimumValue": 2200,
                        "MaximumValue": 2200,
                        "Unit": ""
                    }
                }
            },
            "4": {
                "Description": "Stores ions for advanced subsystems.",
                "Ticks": 80,
                "Energy": 0,
                "Ions": 7,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 12,
                "Silicon": 0,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum capacity",
                        "Key": null,
                        "MinimumValue": 3200,
                        "MaximumValue": 3200,
                        "Unit": ""
                    }
                }
            },
            "5": {
                "Description": "Stores ions for advanced subsystems.",
                "Ticks": 120,
                "Energy": 0,
                "Ions": 12,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 16,
                "Silicon": 0,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum capacity",
                        "Key": null,
                        "MinimumValue": 4500,
                        "MaximumValue": 4500,
                        "Unit": ""
                    }
                }
            }
        },
        "IonCell": {
            "0": {
                "Description": "Collects ions from ion sources.",
                "Ticks": 0,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "efficiency": {
                        "Label": "Efficiency",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    }
                }
            },
            "1": {
                "Description": "Collects ions from ion sources.",
                "Ticks": 30,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 8,
                "Infos": {
                    "efficiency": {
                        "Label": "Efficiency",
                        "Key": null,
                        "MinimumValue": 0.25,
                        "MaximumValue": 0.25,
                        "Unit": ""
                    }
                }
            },
            "2": {
                "Description": "Collects ions from ion sources.",
                "Ticks": 40,
                "Energy": 0,
                "Ions": 2,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 16,
                "Infos": {
                    "efficiency": {
                        "Label": "Efficiency",
                        "Key": null,
                        "MinimumValue": 0.4,
                        "MaximumValue": 0.4,
                        "Unit": ""
                    }
                }
            },
            "3": {
                "Description": "Collects ions from ion sources.",
                "Ticks": 55,
                "Energy": 0,
                "Ions": 4,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 24,
                "Infos": {
                    "efficiency": {
                        "Label": "Efficiency",
                        "Key": null,
                        "MinimumValue": 0.55,
                        "MaximumValue": 0.55,
                        "Unit": ""
                    }
                }
            },
            "4": {
                "Description": "Collects ions from ion sources.",
                "Ticks": 80,
                "Energy": 0,
                "Ions": 6,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 36,
                "Infos": {
                    "efficiency": {
                        "Label": "Efficiency",
                        "Key": null,
                        "MinimumValue": 0.75,
                        "MaximumValue": 0.75,
                        "Unit": ""
                    }
                }
            },
            "5": {
                "Description": "Collects ions from ion sources.",
                "Ticks": 120,
                "Energy": 0,
                "Ions": 10,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 48,
                "Infos": {
                    "efficiency": {
                        "Label": "Efficiency",
                        "Key": null,
                        "MinimumValue": 1,
                        "MaximumValue": 1,
                        "Unit": ""
                    }
                }
            }
        },
        "NeutrinoBattery": {
            "0": {
                "Description": "Stores neutrinos for late-game subsystems.",
                "Ticks": 0,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum capacity",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    }
                }
            },
            "1": {
                "Description": "Stores neutrinos for late-game subsystems.",
                "Ticks": 30,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 2,
                "Silicon": 0,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum capacity",
                        "Key": null,
                        "MinimumValue": 120,
                        "MaximumValue": 120,
                        "Unit": ""
                    }
                }
            },
            "2": {
                "Description": "Stores neutrinos for late-game subsystems.",
                "Ticks": 40,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 2,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 4,
                "Silicon": 0,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum capacity",
                        "Key": null,
                        "MinimumValue": 200,
                        "MaximumValue": 200,
                        "Unit": ""
                    }
                }
            },
            "3": {
                "Description": "Stores neutrinos for late-game subsystems.",
                "Ticks": 55,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 4,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 6,
                "Silicon": 0,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum capacity",
                        "Key": null,
                        "MinimumValue": 320,
                        "MaximumValue": 320,
                        "Unit": ""
                    }
                }
            },
            "4": {
                "Description": "Stores neutrinos for late-game subsystems.",
                "Ticks": 80,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 7,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 8,
                "Silicon": 0,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum capacity",
                        "Key": null,
                        "MinimumValue": 500,
                        "MaximumValue": 500,
                        "Unit": ""
                    }
                }
            },
            "5": {
                "Description": "Stores neutrinos for late-game subsystems.",
                "Ticks": 120,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 12,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 10,
                "Silicon": 0,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum capacity",
                        "Key": null,
                        "MinimumValue": 800,
                        "MaximumValue": 800,
                        "Unit": ""
                    }
                }
            }
        },
        "NeutrinoCell": {
            "0": {
                "Description": "Collects neutrinos from neutrino sources.",
                "Ticks": 0,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "efficiency": {
                        "Label": "Efficiency",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    }
                }
            },
            "1": {
                "Description": "Collects neutrinos from neutrino sources.",
                "Ticks": 30,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 10,
                "Infos": {
                    "efficiency": {
                        "Label": "Efficiency",
                        "Key": null,
                        "MinimumValue": 0.25,
                        "MaximumValue": 0.25,
                        "Unit": ""
                    }
                }
            },
            "2": {
                "Description": "Collects neutrinos from neutrino sources.",
                "Ticks": 40,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 4,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 18,
                "Infos": {
                    "efficiency": {
                        "Label": "Efficiency",
                        "Key": null,
                        "MinimumValue": 0.4,
                        "MaximumValue": 0.4,
                        "Unit": ""
                    }
                }
            },
            "3": {
                "Description": "Collects neutrinos from neutrino sources.",
                "Ticks": 55,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 7,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 26,
                "Infos": {
                    "efficiency": {
                        "Label": "Efficiency",
                        "Key": null,
                        "MinimumValue": 0.55,
                        "MaximumValue": 0.55,
                        "Unit": ""
                    }
                }
            },
            "4": {
                "Description": "Collects neutrinos from neutrino sources.",
                "Ticks": 80,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 12,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 38,
                "Infos": {
                    "efficiency": {
                        "Label": "Efficiency",
                        "Key": null,
                        "MinimumValue": 0.75,
                        "MaximumValue": 0.75,
                        "Unit": ""
                    }
                }
            },
            "5": {
                "Description": "Collects neutrinos from neutrino sources.",
                "Ticks": 120,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 20,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 50,
                "Infos": {
                    "efficiency": {
                        "Label": "Efficiency",
                        "Key": null,
                        "MinimumValue": 1,
                        "MaximumValue": 1,
                        "Unit": ""
                    }
                }
            }
        },
        "Repair": {
            "0": {
                "Description": "Repairs hull while the ship is almost stationary.",
                "Ticks": 0,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum repair rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum repair rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "1": {
                "Description": "Repairs hull while the ship is almost stationary.",
                "Ticks": 30,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 8,
                "Metal": 0,
                "Silicon": 6,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum repair rate",
                        "Key": null,
                        "MinimumValue": 0.05,
                        "MaximumValue": 0.05,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum repair rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "2": {
                "Description": "Repairs hull while the ship is almost stationary.",
                "Ticks": 40,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 16,
                "Metal": 0,
                "Silicon": 10,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum repair rate",
                        "Key": null,
                        "MinimumValue": 0.07,
                        "MaximumValue": 0.07,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum repair rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "3": {
                "Description": "Repairs hull while the ship is almost stationary.",
                "Ticks": 55,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 24,
                "Metal": 0,
                "Silicon": 16,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum repair rate",
                        "Key": null,
                        "MinimumValue": 0.1,
                        "MaximumValue": 0.1,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum repair rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "4": {
                "Description": "Repairs hull while the ship is almost stationary.",
                "Ticks": 80,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 36,
                "Metal": 0,
                "Silicon": 24,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum repair rate",
                        "Key": null,
                        "MinimumValue": 0.14,
                        "MaximumValue": 0.14,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum repair rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "5": {
                "Description": "Repairs hull while the ship is almost stationary.",
                "Ticks": 120,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 48,
                "Metal": 0,
                "Silicon": 32,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum repair rate",
                        "Key": null,
                        "MinimumValue": 0.19,
                        "MaximumValue": 0.19,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum repair rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            }
        },
        "ResourceMiner": {
            "0": {
                "Description": "Mines standard asteroid resources.",
                "Ticks": 0,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum mining rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum mining rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "1": {
                "Description": "Mines standard asteroid resources.",
                "Ticks": 30,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 8,
                "Metal": 0,
                "Silicon": 4,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum mining rate",
                        "Key": null,
                        "MinimumValue": 0.002,
                        "MaximumValue": 0.002,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum mining rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "2": {
                "Description": "Mines standard asteroid resources.",
                "Ticks": 40,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 16,
                "Metal": 0,
                "Silicon": 8,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum mining rate",
                        "Key": null,
                        "MinimumValue": 0.003,
                        "MaximumValue": 0.003,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum mining rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "3": {
                "Description": "Mines standard asteroid resources.",
                "Ticks": 55,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 24,
                "Metal": 0,
                "Silicon": 12,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum mining rate",
                        "Key": null,
                        "MinimumValue": 0.0042,
                        "MaximumValue": 0.0042,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum mining rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "4": {
                "Description": "Mines standard asteroid resources.",
                "Ticks": 80,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 36,
                "Metal": 0,
                "Silicon": 18,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum mining rate",
                        "Key": null,
                        "MinimumValue": 0.0056,
                        "MaximumValue": 0.0056,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum mining rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "5": {
                "Description": "Mines standard asteroid resources.",
                "Ticks": 120,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 48,
                "Metal": 0,
                "Silicon": 24,
                "Infos": {
                    "maximumRate": {
                        "Label": "Maximum mining rate",
                        "Key": null,
                        "MinimumValue": 0.0072,
                        "MaximumValue": 0.0072,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum mining rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            }
        },
        "Shield": {
            "0": {
                "Description": "Stores damage in a rechargeable shield layer.",
                "Ticks": 0,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum shield",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    },
                    "maximumRate": {
                        "Label": "Maximum charge rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum charge rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "1": {
                "Description": "Stores damage in a rechargeable shield layer.",
                "Ticks": 35,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 8,
                "Metal": 0,
                "Silicon": 8,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum shield",
                        "Key": null,
                        "MinimumValue": 20,
                        "MaximumValue": 20,
                        "Unit": ""
                    },
                    "maximumRate": {
                        "Label": "Maximum charge rate",
                        "Key": null,
                        "MinimumValue": 0.1,
                        "MaximumValue": 0.1,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum charge rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "2": {
                "Description": "Stores damage in a rechargeable shield layer.",
                "Ticks": 45,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 16,
                "Metal": 0,
                "Silicon": 16,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum shield",
                        "Key": null,
                        "MinimumValue": 35,
                        "MaximumValue": 35,
                        "Unit": ""
                    },
                    "maximumRate": {
                        "Label": "Maximum charge rate",
                        "Key": null,
                        "MinimumValue": 0.14,
                        "MaximumValue": 0.14,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum charge rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "3": {
                "Description": "Stores damage in a rechargeable shield layer.",
                "Ticks": 65,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 24,
                "Metal": 0,
                "Silicon": 24,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum shield",
                        "Key": null,
                        "MinimumValue": 50,
                        "MaximumValue": 50,
                        "Unit": ""
                    },
                    "maximumRate": {
                        "Label": "Maximum charge rate",
                        "Key": null,
                        "MinimumValue": 0.18,
                        "MaximumValue": 0.18,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum charge rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "4": {
                "Description": "Stores damage in a rechargeable shield layer.",
                "Ticks": 95,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 36,
                "Metal": 0,
                "Silicon": 36,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum shield",
                        "Key": null,
                        "MinimumValue": 65,
                        "MaximumValue": 65,
                        "Unit": ""
                    },
                    "maximumRate": {
                        "Label": "Maximum charge rate",
                        "Key": null,
                        "MinimumValue": 0.23,
                        "MaximumValue": 0.23,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum charge rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            },
            "5": {
                "Description": "Stores damage in a rechargeable shield layer.",
                "Ticks": 135,
                "Energy": 0,
                "Ions": 6,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 48,
                "Metal": 0,
                "Silicon": 48,
                "Infos": {
                    "maximum": {
                        "Label": "Maximum shield",
                        "Key": null,
                        "MinimumValue": 80,
                        "MaximumValue": 80,
                        "Unit": ""
                    },
                    "maximumRate": {
                        "Label": "Maximum charge rate",
                        "Key": null,
                        "MinimumValue": 0.28,
                        "MaximumValue": 0.28,
                        "Unit": "/tick"
                    },
                    "minimumRate": {
                        "Label": "Minimum charge rate",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": "/tick"
                    }
                }
            }
        },
        "StructureOptimizer": {
            "0": {
                "Description": "Passively reduces effective structural load.",
                "Ticks": 0,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 0,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 0,
                "Infos": {
                    "reductionPercent": {
                        "Label": "Structural load reduction",
                        "Key": null,
                        "MinimumValue": 0,
                        "MaximumValue": 0,
                        "Unit": ""
                    }
                }
            },
            "1": {
                "Description": "Passively reduces effective structural load.",
                "Ticks": 40,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 1,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 8,
                "Infos": {
                    "reductionPercent": {
                        "Label": "Structural load reduction",
                        "Key": null,
                        "MinimumValue": 0.12,
                        "MaximumValue": 0.12,
                        "Unit": ""
                    }
                }
            },
            "2": {
                "Description": "Passively reduces effective structural load.",
                "Ticks": 55,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 2,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 16,
                "Infos": {
                    "reductionPercent": {
                        "Label": "Structural load reduction",
                        "Key": null,
                        "MinimumValue": 0.2,
                        "MaximumValue": 0.2,
                        "Unit": ""
                    }
                }
            },
            "3": {
                "Description": "Passively reduces effective structural load.",
                "Ticks": 75,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 4,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 24,
                "Infos": {
                    "reductionPercent": {
                        "Label": "Structural load reduction",
                        "Key": null,
                        "MinimumValue": 0.26,
                        "MaximumValue": 0.26,
                        "Unit": ""
                    }
                }
            },
            "4": {
                "Description": "Passively reduces effective structural load.",
                "Ticks": 105,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 8,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 36,
                "Infos": {
                    "reductionPercent": {
                        "Label": "Structural load reduction",
                        "Key": null,
                        "MinimumValue": 0.3,
                        "MaximumValue": 0.3,
                        "Unit": ""
                    }
                }
            },
            "5": {
                "Description": "Passively reduces effective structural load.",
                "Ticks": 145,
                "Energy": 0,
                "Ions": 0,
                "Neutrinos": 14,
                "Carbon": 0,
                "Hydrogen": 0,
                "Metal": 0,
                "Silicon": 48,
                "Infos": {
                    "reductionPercent": {
                        "Label": "Structural load reduction",
                        "Key": null,
                        "MinimumValue": 0.33333334,
                        "MaximumValue": 0.33333334,
                        "Unit": ""
                    }
                }
            }
        }
    }
};

for (let x in data.Subsystems) {

    var clone = document.importNode(systemTemplate.content, true).firstElementChild;
    parent.appendChild(clone);
    clone.querySelector("summary").innerHTML = x;

    var stats = data.Subsystems[x];

    var prev = null;

    for (let y in stats) {
        {
            if (y == 0)
                continue;
            var clone2 = document.importNode(template.content, true).firstElementChild;;
            clone.appendChild(clone2);
            clone2.querySelector("summary").innerHTML = y.toString();

            var iStat = stats[y];

            clone2.querySelector("#desc").innerHTML = iStat.Description;
            clone2.querySelector("#cost").innerHTML = `${iStat.Ticks} Ticks: ${iStat.Energy}/${iStat.Ions}/${iStat.Neutrinos} (E/I/N) `;

            if (iStat.Metal != 0) clone2.querySelector("#cost").innerHTML += `${iStat.Metal} Metal `;
            if (iStat.Hydrogen != 0) clone2.querySelector("#cost").innerHTML += `${iStat.Hydrogen} Hydrogen `;
            if (iStat.Silicon != 0) clone2.querySelector("#cost").innerHTML += `${iStat.Silicon} Silicon `;

            var exp3 = clone2.querySelector("#Infos");

            console.log(iStat.Infos);

            for (let info in iStat.Infos) {
                var d = iStat.Infos[info];

                if (prev != null && (iStat.Infos[info].MinimumValue == prev[info].MinimumValue) &&
                    (iStat.Infos[info].MaximumValue == prev[info].MaximumValue)) continue;

                var clone3 = document.importNode(templateInfo.content, true).firstElementChild;
                exp3.appendChild(clone3);


                clone3.querySelector("#label").innerHTML = d.Label;
                clone3.querySelector("#from").innerHTML = d.MinimumValue;
                clone3.querySelector("#to").innerHTML = d.MaximumValue;
                clone3.querySelector("#unit").innerHTML = d.Unit;
            }
            prev = iStat.Infos;
        }
    }
    prev = null;
}