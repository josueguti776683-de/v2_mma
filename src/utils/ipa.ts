/**
 * American English IPA (International Phonetic Alphabet) Transcriptions
 * custom-designed for Technical Maintenance Academy (TMA-STE).
 * Handles isolated terms, compound words, and hyphenated verbs.
 */

export const IPA_DICT: Record<string, string> = {
  // --- A ---
  "ADD": "/æd/",
  "ADJUST": "/əˈdʒʌst/",
  "ALIGN": "/əˈlaɪn/",
  "APPLY": "/əˈplaɪ/",
  "ASSEMBLE": "/əˈsɛm.bəl/",
  "INSPECT": "/ɪnˈspɛkt/",
  "DEGREASE": "/diːˈɡriːs/",
  "REMOVE": "/rɪˈmuːv/",
  "INSTALL": "/ɪnˈstɔːl/",
  "REPLACE": "/rɪˈpleɪs/",
  "TORQUE": "/tɔːrk/",
  "BLEED": "/bliːd/",
  "CALIBRATE": "/ˈkæl.ə.breɪt/",
  "MEASURE": "/ˈmɛʒ.ər/",
  "CLEAN": "/kliːn/",
  "DRAIN": "/dreɪn/",
  "SECURE": "/səˈkjʊr/",
  "VERIFY": "/ˈvɛr.ə.faɪ/",
  "TEST": "/tɛst/",
  "CHECK": "/tʃɛk/",
  "AILERON": "/ˈeɪ.lə.rɑːn/",
  "APU": "/ˌeɪ.piːˈjuː/",
  "ACCESS": "/ˈæk.sɛs/",
  "ADJUSTMENT": "/əˈdʒʌst.mənt/",
  "ACTIVE": "/ˈæk.tɪv/",
  "INACTIVE": "/ɪnˈæk.tɪv/",
  "ABNORMAL": "/æbˈnɔːr.məl/",
  "AVAILABLE": "/əˈveɪ.lə.bəl/",
  "ARMED": "/ɑːrmd/",
  "DISARMED": "/dɪsˈɑːrmd/",
  "ALARM": "/əˈlɑːrm/",
  "ATTENTION": "/əˈtɛn.ʃən/",
  "ASSEMBLY": "/əˈsɛm.bli/",
  "ACTUATOR": "/ˈæk.tʃu.eɪ.tər/",
  "ACCUMULATOR": "/əˈkjuː.mjə.leɪ.tər/",
  "AIR-CONDITIONING": "/ˈɛr.kənˌdɪʃ.ən.ɪŋ/",
  "AUTOPILOT": "/ˈɔː.toʊˌpaɪ.lət/",
  "AMPENNAGE": "/ˌɛm.pəˈnɑːʒ/",
  "EMPENNAGE": "/ˌɛm.pəˈnɑːʒ/",
  "AMPERAGE": "/ˈæm.pə.rɪdʒ/",
  "ALTERNATOR": "/ˈɔːl.tər.neɪ.tər/",
  "ANALYZER": "/ˈæn.ə.laɪ.zər/",
  "ANALYZE": "/ˈæn.ə.laɪz/",
  "ANTENNA": "/ænˈtɛn.ə/",
  "ANEMOMETER": "/ˌæn.əˈmɑː.mə.tər/",
  "AVIATION": "/ˌeɪ.viˈeɪ.ʃən/",
  "AVIONICS": "/ˌeɪ.viˈɑː.nɪks/",
  "ATTACH": "/əˈtætʃ/",

  // --- B ---
  "BATTERY": "/ˈbæt.ər.i/",
  "BUS": "/bʌs/",
  "BAR": "/bɑːr/",
  "BREAKER": "/ˈbreɪ.kər/",
  "BLADE": "/bleɪd/",
  "BRAKE": "/breɪk/",
  "BULKHEAD": "/ˈbʌlk.hɛd/",
  "BENT": "/bɛnt/",
  "BROKEN": "/ˈbroʊ.kən/",
  "BURNT": "/bɜːrnt/",
  "BURST": "/bɜːrst/",
  "BLOCKED": "/blɑːkt/",
  "BYPASS": "/ˈbaɪ.pæs/",
  "BYPASSED": "/ˈbaɪ.pæst/",
  "BLEEDING": "/ˈbliː.dɪŋ/",
  "BOND": "/bɑːnd/",
  "BONDING": "/ˈbɑːn.dɪŋ/",
  "BENDING": "/ˈbɛn.dɪŋ/",
  "BUSHING": "/ˈbʊʃ.ɪŋ/",
  "BEVAL": "/ˈbɛv.əl/",
  "BEARING": "/ˈbɛr.ɪŋ/",
  "BEACON": "/ˈbiː.kən/",
  "BLOWER": "/ˈbloʊ.ər/",
  "BOOT": "/buːt/",
  "BOOST": "/buːst/",
  "BOLT": "/boʊlt/",
  "BRACKET": "/ˈbræk.ɪt/",
  "BUTTSTRAP": "/ˈbʌt.stræp/",
  "BUTTON": "/ˈbʌt.ən/",

  // --- C ---
  "CABLE": "/ˈkeɪ.bəl/",
  "CONNECTOR": "/kəˈnɛk.tər/",
  "CONTACTOR": "/kənˈtæk.tər/",
  "CIRCUIT": "/ˈsɜːr.kət/",
  "COMPRESSOR": "/kəmˈprɛs.ər/",
  "COUPLING": "/ˈkʌp.lɪŋ/",
  "CLUTCH": "/klʌtʃ/",
  "COCKPIT": "/ˈkɑːk.pɪt/",
  "CABIN": "/ˈkæb.ɪn/",
  "CARGO": "/ˈkɑːr.ɡoʊ/",
  "COMPARTMENT": "/kəmˈpɑːrt.mənt/",
  "CYLINDER": "/ˈsɪl.ən.dər/",
  "CAUTION": "/ˈkɔː.ʃən/",
  "CLOTHING": "/ˈkloʊ.ðɪŋ/",
  "CORROSIVE": "/kəˈrʊ.sɪv/",
  "CORROSION": "/kəˈroʊ.ʒən/",
  "CRASH": "/kræʃ/",
  "CLAMP": "/klæmp/",
  "CLEANING": "/ˈkliː.nɪŋ/",
  "CRACKED": "/krækt/",
  "CRACK": "/kræk/",
  "CLOGGED": "/klɑːɡd/",
  "CORRODED": "/kəˈroʊ.dɪd/",
  "CONTAMINATED": "/kənˈtæm.ə.neɪ.tɪd/",
  "CLOSED": "/kloʊzd/",
  "COAT": "/koʊt/",
  "CRIMP": "/krɪmp/",
  "CALIBRATION": "/ˌkæl.əˈbreɪ.ʃən/",
  "CHAMBER": "/ˈtʃeɪm.bər/",
  "CONDUIT": "/ˈkɑːn.du.ɪt/",
  "CHARGING": "/ˈtʃɑːr.dʒɪŋ/",
  "CHECKING": "/ˈtʃɛk.ɪŋ/",
  "CHUTE": "/ʃuːt/",
  "CLEARANCE": "/ˈklɪr.əns/",
  "COOLING": "/ˈkuː.lɪŋ/",
  "COWL": "/kaʊl/",
  "CRANK": "/kræŋk/",
  "COTTER": "/ˈkɑː.tər/",

  // --- D ---
  "DANGER": "/ˈdeɪn.dʒər/",
  "DEFECT": "/ˈdiː.fɛkt/",
  "DAMAGE": "/ˈdæm.ɪdʒ/",
  "DAMAGED": "/ˈdæm.ɪdʒd/",
  "DEGRADED": "/dɪˈɡreɪ.dɪd/",
  "DEACTIVATED": "/diˈæk.tə.veɪ.tɪd/",
  "DISENGAGED": "/ˌdɪs.ɪnˈɡeɪdʒd/",
  "DISCONNECTED": "/ˌdɪs.kəˈnɛk.tɪd/",
  "DEPRESSURIZED": "/diːˈprɛʃ.ə.raɪzd/",
  "DE-ENERGIZED": "/diːˈɛn.ər.dʒaɪzd/",
  "DIRTY": "/ˈdɜːr.ti/",
  "DRIFT": "/drɪft/",
  "DISASSEMBLE": "/ˌdɪs.əˈsɛm.bəl/",
  "DISCONNECT": "/ˌdɪs.kəˈnɛkt/",
  "DRILL": "/drɪl/",
  "DRY": "/draɪ/",
  "DUCT": "/dʌkt/",
  "DOOR": "/dɔːr/",
  "DE-ICE": "/diːˈaɪs/",
  "DEPRESSURIZE": "/diːˈprɛʃ.ə.raɪz/",
  "DECREASE": "/dɪˈkriːs/",
  "DRAINING": "/ˈdreɪn.ɪŋ/",
  "DISTRIBUTION": "/ˌdɪs.trɪˈbjuː.ʃən/",
  "DETECTOR": "/dɪˈtɛk.tər/",
  "DIAPHRAGM": "/ˈdaɪ.ə.fræm/",
  "DILUENT": "/ˈdɪl.ju.ənt/",
  "DIPSTICK": "/ˈdɪp.stɪk/",
  "DISCHARGE": "/ˈdɪs.tʃɑːrdʒ/",
  "DOME": "/doʊm/",
  "DEFLECTOR": "/dɪˈflɛk.tər/",

  // --- E ---
  "ENGINE": "/ˈɛn.dʒɪn/",
  "ELEVATOR": "/ˈɛl.ə.veɪ.tər/",
  "EMPENNAGES": "/ˌɛm.pəˈnɑːʒ.ɪz/",
  "ELECTRICAL": "/ɪˈlɛk.trɪ.kəl/",
  "EMERGENCY": "/ɪˈmɜːr.dʒən.si/",
  "EVACUATE": "/ɪˈvæk.ju.eɪt/",
  "EXTINGUISH": "/ɪkˈstɪŋ.ɡwɪʃ/",
  "EXIT": "/ˈɛɡ.zɪt/",
  "EXPLOSION": "/ɪkˈsploʊ.ʒən/",
  "EDGES": "/ˈɛdʒ.ɪz/",
  "ENABLED": "/ɪˈneɪ.bəld/",
  "DISABLED": "/dɪsˈeɪ.bəld/",
  "ENGAGED": "/ɪnˈɡeɪdʒd/",
  "ENERGIZED": "/ˈɛn.ər.dʒaɪzd/",
  "EXPLODED": "/ɪkˈsploʊ.dɪd/",
  "EMPTY": "/ˈɛmp.ti/",
  "EJECT": "/ɪˈdʒɛkt/",
  "EXPULSION": "/ɪkˈspʌl.ʃən/",
  "EXHAUST": "/ɪɡˈzɔːst/",
  "EXTINGUISHER": "/ɪkˈstɪŋ.ɡwɪ.ʃər/",
  "ELEMENT": "/ˈɛl.ə.mənt/",
  "ELEVATION": "/ˌɛl.əˈveɪ.ʃən/",
  "EQUIPMENT": "/ɪˈkwɪp.mənt/",

  // --- F ---
  "FUSELAGE": "/ˈfjuː.sə.lɑːʒ/",
  "FAIRING": "/ˈfɛr.ɪŋ/",
  "FLAP": "/flæp/",
  "FRAME": "/freɪm/",
  "FUSE": "/fjuːz/",
  "FLAMMABLE": "/ˈflæm.ə.bəl/",
  "FOOTWEAR": "/ˈfʊt.wer/",
  "FIRST": "/fɜːrst/",
  "FIRE": "/faɪər/",
  "FAULT": "/fɔːlt/",
  "FAILURE": "/ˈfeɪ.ljər/",
  "FLOODED": "/ˈflʌd.ɪd/",
  "FRACTURED": "/ˈfræk.tʃərd/",
  "FLUSH": "/flʌʃ/",
  "FIX": "/fɪks/",
  "FILL": "/fɪl/",
  "FITTING": "/ˈfɪt.ɪŋ/",
  "FILTER": "/ˈfɪl.tər/",
  "FLANGE": "/flændʒ/",
  "FUEL": "/ˈfjuː.əl/",
  "FLIGHT": "/flaɪt/",
  "FLOW": "/floʊ/",
  "FLUID": "/ˈfluː.ɪd/",
  "FAN": "/fæn/",
  "FASTENER": "/ˈfæs.ən.ər/",
  "FIN": "/fɪn/",
  "FUSEPIN": "/ˈfjuːz.pɪn/",

  // --- G ---
  "GENERATOR": "/ˈdʒɛn.ə.reɪ.tər/",
  "GEARBOX": "/ˈɡɪr.bɑːks/",
  "GEAR": "/ɡɪr/",
  "GOGGLES": "/ˈɡɑː.ɡəlz/",
  "GLOVES": "/ɡlʌvz/",
  "GROUNDED": "/ˈɡraʊn.dɪd/",
  "GROUND": "/ɡraʊnd/",
  "GREASE": "/ɡriːs/",
  "GAUGE": "/ɡeɪdʒ/",
  "GAUGING": "/ˈɡeɪ.dʒɪŋ/",
  "GASKET": "/ˈɡæs.kɪt/",
  "GIMBAL": "/ˈdʒɪm.bəl/",
  "GLOVE": "/ɡlʌv/",
  "GOVERNOR": "/ˈɡʌv.ər.nər/",
  "GRIP": "/ɡrɪp/",
  "GUIDE": "/ɡaɪd/",

  // --- H ---
  "HARNESS": "/ˈhɑːr.nəs/",
  "HELMET": "/ˈhɛl.mət/",
  "HAZARD": "/ˈhæz.ərd/",
  "HIGH": "/haɪ/",
  "HOT": "/hɑːt/",
  "HEAT": "/hiːt/",
  "HYDRAULIC": "/haɪˈdrɔː.lɪk/",
  "HINGE": "/hɪndʒ/",
  "HOSE": "/hoʊz/",
  "HOUSING": "/ˈhaʊ.zɪŋ/",
  "HANGER": "/ˈhæŋ.ər/",
  "HEAD": "/hɛd/",
  "HEATER": "/ˈhiː.tər/",
  "HUB": "/hʌb/",

  // --- I ---
  "INVERTER": "/ɪnˈvɜːr.tər/",
  "INDICATOR": "/ˈɪn.dɪ.keɪ.tər/",
  "INOPERATIVE": "/ɪnˈɑː.pə.reɪ.tɪv/",
  "ISOLATED": "/ˈaɪ.sə.leɪ.tɪd/",
  "ISOLATE": "/ˈaɪ.sə.leɪt/",
  "IMPEDANCE": "/ɪmˈpiː.dəns/",
  "INSPECTING": "/ɪnˈspɛkt.ɪŋ/",
  "INSPECTION": "/ɪnˈspɛk.ʃən/",
  "INSTALLING": "/ɪnˈstɔːl.ɪŋ/",
  "INSULATION": "/ˌɪn.səˈleɪ.ʃən/",
  "INSULATE": "/ˈɪn.sə.leɪt/",
  "IGNITER": "/ɪɡˈnaɪ.tər/",
  "IMPELLER": "/ɪmˈpɛl.ər/",
  "INDICATING": "/ˈɪn.dɪ.keɪ.tɪŋ/",
  "INLET": "/ˈɪn.lɛt/",
  "INTERNAL": "/ɪnˈtɜːr.nəl/",
  "INSTRUMENT": "/ˈɪn.strə.mənt/",

  // --- J ---
  "JAMMED": "/dʒæmd/",
  "JACK": "/dʒæk/",
  "JOINT": "/dʒɔɪnt/",
  "JUNCTION": "/ˈdʒʌŋk.ʃən/",
  "JET": "/dʒɛt/",
  "JUMPER": "/ˈdʒʌm.pər/",

  // --- K ---
  "KEY": "/kiː/",
  "KIT": "/kɪt/",
  "KNOB": "/nɑːb/",
  "KEEPER": "/ˈkiː.pər/",

  // --- L ---
  "LANDING": "/ˈlæn.dɪŋ/",
  "LIGHT": "/laɪt/",
  "LOCKED": "/lɑːkt/",
  "LEAKING": "/ˈliː.kɪŋ/",
  "LOOSE": "/luːs/",
  "LOW": "/loʊ/",
  "LIMIT": "/ˈlɪm.ɪt/",
  "LUBRICATE": "/ˈluː.brɪ.keɪt/",
  "LOOSEN": "/ˈluː.sən/",
  "LOCKWIRE": "/ˈlɑːk.waɪ.ər/",
  "LOGGING": "/ˈlɑː.ɡɪŋ/",
  "LUBRICANT": "/ˈluː.brɪ.kənt/",
  "LEAK": "/liːk/",
  "LEVER": "/ˈlɛv.ər/",
  "LATCH": "/lætʃ/",
  "LIFT": "/lɪft/",
  "LINE": "/laɪn/",
  "LINK": "/lɪŋk/",
  "LINER": "/ˈlaɪ.nər/",
  "LOUVER": "/ˈluː.vər/",
  "LUG": "/lʌɡ/",

  // --- M ---
  "MAINTENANCE": "/ˈmeɪn.tə.nəns/",
  "MASK": "/mæsk/",
  "MEDICAL": "/ˈmɛd.ɪ.kəl/",
  "MALFUNCTION": "/mælˈfʌŋk.ʃən/",
  "MISSING": "/ˈmɪs.ɪŋ/",
  "MESSY": "/ˈmɛs.i/",
  "MIX": "/mɪks/",
  "MECHANISM": "/ˈmɛk.ə.nɪz.əm/",
  "MANIFOLD": "/ˈmæn.ə.foʊld/",
  "METER": "/ˈmiː.tər/",
  "MICROPHONE": "/ˈmaɪ.krə.foʊn/",
  "MODULE": "/ˈmɑː.dʒuːl/",
  "MOTOR": "/ˈmoʊ.tər/",
  "MOUNT": "/maʊnt/",
  "MOUNTING": "/ˈmaʊn.tɪŋ/",
  "MUFFLER": "/ˈmʌf.lər/",

  // --- N ---
  "NOZZLE": "/ˈnɑː.zəl/",
  "NOTES": "/noʊts/",
  "NOTE": "/noʊt/",
  "NOTICE": "/ˈnoʊ.t̬ɪs/",
  "NORMAL": "/ˈnɔːr.məl/",
  "NOISE": "/nɔɪz/",
  "NUT": "/nʌt/",
  "NAVIGATIONAL": "/ˌnæv.əˈɡeɪ.ʃən.əl/",
  "NIPPLE": "/ˈnɪp.əl/",
  "NON-DESTRUCTIVE": "/ˌnɑːn.dɪˈstrʌk.tɪv/",
  "NOSE": "/noʊz/",

  // --- O ---
  "OPERATIONAL": "/ˌɑː.pəˈreɪ.ʃən.əl/",
  "OPEN": "/ˈoʊ.pən/",
  "OPENED": "/ˈoʊ.pənd/",
  "OVERHEATED": "/ˌoʊ.vərˈhiː.tɪd/",
  "OIL": "/ɔɪl/",
  "OUTLET": "/ˈaʊt.lɛt/",
  "O-RING": "/ˈoʊ.rɪŋ/",
  "ORIENTATION": "/ˌɔːr.i.ənˈteɪ.ʃən/",
  "OVERPRESSURE": "/ˌoʊ.vərˈprɛʃ.ər/",
  "OVERHAUL": "/ˈoʊ.vər.hɔːl/",
  "OXYGEN": "/ˈɑːk.sɪ.dʒən/",
  "ORIFICE": "/ˈɔːr.ə.fɪs/",
  "OUTPUT": "/ˈaʊt.pʊt/",

  // --- P ---
  "PANEL": "/ˈpæn.əl/",
  "PIN": "/pɪn/",
  "PROTECTIVE": "/prəˈtɛk.tɪv/",
  "POINT": "/pɔɪnt/",
  "PRESSURE": "/ˈprɛʃ.ər/",
  "PRESSURIZED": "/ˈprɛʃ.ə.raɪzd/",
  "PUSH-BUTTON": "/ˈpʊʃˌbʌt.ən/",
  "PAINT": "/peɪnt/",
  "PURGE": "/pɜːrdʒ/",
  "PUMP": "/pʌmp/",
  "PISTON": "/ˈpɪs.tən/",
  "PIPE": "/paɪp/",
  "PACKING": "/ˈpæk.ɪŋ/",
  "PAD": "/pæd/",
  "PASSAGE": "/ˈpæs.ɪdʒ/",
  "PILOT": "/ˈpaɪ.lət/",
  "PITCH": "/pɪtʃ/",
  "PLATE": "/pleɪt/",
  "PLUG": "/plʌɡ/",
  "PNEUMATIC": "/nuːˈmæt.ɪk/",
  "PORT": "/pɔːrt/",
  "POSITION": "/pəˈzɪʃ.ən/",
  "POWER": "/ˈpaʊ.ər/",
  "PROBE": "/proʊb/",
  "PROPELLER": "/prəˈpɛl.ər/",
  "PROTECTION": "/prəˈtɛk.ʃən/",
  "PROTOCOL": "/ˈroʊ.t̬ə.kɑːl/",
  "PULLEY": "/ˈpʊl.i/",

  // --- Q ---
  "QUANTITY": "/ˈkwɑːn.t̬ə.t̬i/",
  "QUICK-DISCONNECT": "/ˈkwɪk.dɪs.kəˌnɛkt/",
  "QUADRANT": "/ˈkwɑː.drənt/",

  // --- R ---
  "RECTIFIER": "/ˈrɛk.tə.faɪ.ər/",
  "RELAY": "/ˈriː.leɪ/",
  "RUDDER": "/ˈrʌd.ər/",
  "RIB": "/rɪb/",
  "RETRACTION": "/rɪˈtræk.ʃən/",
  "ROTOR": "/ˈroʊ.t̬ər/",
  "RISK": "/rɪsk/",
  "READY": "/ˈrɛd.i/",
  "RESTRICTED": "/rɪˈstrɪk.tɪd/",
  "RUPTURED": "/ˈrʌp.tʃərd/",
  "REPAIR": "/rɪˈpɛr/",
  "REWIND": "/ˌriːˈwaɪnd/",
  "RECHARGE": "/ˌriːˈtʃɑːrdʒ/",
  "RESET": "/ˌriːˈsɛt/",
  "REPLACEMENT": "/rɪˈpleɪs.mənt/",
  "REMOVAL": "/rɪˈmuː.vəl/",
  "RADOME": "/ˈreɪ.doʊm/",
  "RAMP": "/ræmp/",
  "RANGE": "/reɪndʒ/",
  "RATE": "/reɪt/",
  "RATIO": "/ˈreɪ.ʃi.oʊ/",
  "RECEIVER": "/rɪˈsiː.vər/",
  "RECEPTACLE": "/rɪˈsɛp.tə.kəl/",
  "REDULATOR": "/ˈrɛɡ.jə.leɪ.tər/",
  "REGULATOR": "/ˈrɛɡ.jə.leɪ.tər/",
  "REINFORCEMENT": "/ˌriː.ɪnˈfɔːrs.mənt/",
  "RESERVOIR": "/ˈrɛz.ər.vwɑːr/",
  "RESISTANCE": "/rɪˈzɪs.təns/",
  "RESONATOR": "/ˈrɛz.ən.eɪ.tər/",
  "RESTRICTOR": "/rɪˈstrɪk.tər/",
  "RETAINER": "/rɪˈteɪ.nər/",
  "RING": "/rɪŋ/",
  "RIVET": "/ˈrɪv.ɪt/",
  "ROD": "/rɑːd/",
  "ROLL": "/roʊl/",
  "ROUTING": "/ˈruː.t̬ɪŋ/",
  "RUN": "/rʌn/",

  // --- S ---
  "SPAR": "/spɑːr/",
  "SKIN": "/skɪn/",
  "STRINGER": "/ˈstrɪŋ.ər/",
  "SLAT": "/slæt/",
  "SPOILER": "/ˈspɔɪ.lər/",
  "STRUT": "/səˈtrʌt/",
  "SWITCH": "/swɪtʃ/",
  "SHIELD": "/ʃiːld/",
  "SHUTOFF": "/ˈʃʌt.ɔːf/",
  "SAFE": "/seɪf/",
  "UNSAFE": "/ʌnˈseɪf/",
  "SHARP": "/ʃɑːrp/",
  "SERVICEABLE": "/ˈsɜːr.vɪ.sə.bəl/",
  "UNSERVICEABLE": "/ʌnˈsɜːr.vɪ.sə.bəl/",
  "STANDBY": "/ˈstænd.baɪ/",
  "SEALED": "/siːld/",
  "UNSEALED": "/ʌnˈsiːld/",
  "SHORTED": "/ˈʃɔːr.t̬ɪd/",
  "SLIPPAGE": "/ˈslɪp.ɪdʒ/",
  "SMELL": "/smɛl/",
  "SMOKE": "/smoʊk/",
  "STUCK": "/stʌk/",
  "SEIZED": "/siːzd/",
  "STATIC": "/ˈstæt.ɪk/",
  "SOLDER": "/ˈsɑː.dər/",
  "SEAL": "/siːl/",
  "STRAIGHTEN": "/ˈstreɪ.tən/",
  "SHUNT": "/ʃʌnt/",
  "STEERING": "/ˈstɪr.ɪŋ/",
  "SOLENOID": "/ˈsoʊ.lə.nɔɪd/",
  "SENSOR": "/ˈsɛn.sər/",
  "SCREEN": "/skriːn/",
  "SEALANT": "/ˈsiː.lənt/",
  "SELECTOR": "/səˈlɛk.tər/",
  "SEQUENCE": "/ˈsiː.kwəns/",
  "SHACKLE": "/ˈʃæk.əl/",
  "SHAFT": "/ʃæft/",
  "SHIM": "/ʃɪm/",
  "SHOCK": "/ʃɑːk/",
  "SHROUD": "/ʃraʊd/",
  "SIGNALS": "/ˈsɪɡ.nəlz/",
  "SLEEVE": "/sliːv/",
  "SLING": "/slɪŋ/",
  "SOCKET": "/ˈsɑː.kɪt/",
  "SPLICE": "/splaɪs/",
  "SPRING": "/sprɪŋ/",
  "SPROCKET": "/ˈsprɑː.kɪt/",
  "STABILITY": "/stəˈbɪl.ə.t̬i/",
  "STABILIZER": "/ˈsteɪ.bə.laɪ.zər/",
  "STARTER": "/ˈstɑːr.tər/",
  "STRAP": "/stræp/",
  "SUMP": "/sʌmp/",
  "SUPPORT": "/səˈpɔːrt/",
  "SURFACE": "/ˈsɜːr.fəs/",
  "SYSTEM": "/ˈsɪs.təm/",

  // --- T ---
  "TRANSFORMER": "/trænsˈfɔːr.mər/",
  "TRIM": "/trɪm/",
  "TAB": "/tæb/",
  "TIRE": "/ˈtaɪ.ər/",
  "TURBINE": "/ˈtɜːr.baɪn/",
  "TANK": "/tæŋk/",
  "THERMOCOUPLE": "/ˈθɜːr.moʊˌkʌp.əl/",
  "TOXIC": "/ˈtɑːk.sɪk/",
  "TRIPPED": "/trɪpt/",
  "TEMPERATURE": "/ˈtɛm.prə.tʃər/",
  "TIGHTEN": "/ˈtaɪ.tən/",
  "TAP": "/tæp/",
  "THREAD": "/θrɛd/",
  "TAG": "/tæɡ/",
  "TROUBLESHOOT": "/ˈtrʌb.əl.ʃuːt/",
  "TOLERANCE": "/ˈtɑː.lər.əns/",
  "TACHOMETER": "/tæˈkɑː.mə.tər/",
  "TEE": "/tiː/",
  "TENSION": "/ˈtɛn.ʃən/",
  "TERMINAL": "/ˈtɜːr.mə.nəl/",
  "THERMOMETER": "/θərˈmɑː.mə.tər/",
  "THRUST": "/θrʌst/",
  "TORQUE-STRIPE": "/ˈtɔːrk.straɪp/",
  "TRANSDUCER": "/trænsˈduː.sər/",
  "TRANSMITTER": "/trænˈsmɪt.ər/",
  "TUBE": "/tuːb/",
  "TYPICAL": "/ˈtɪp.ɪ.kəl/",

  // --- U ---
  "UNLOCKED": "/ʌnˈlɑːkt/",
  "UNPRESSURIZED": "/ʌnˈprɛʃ.ə.raɪzd/",
  "UNDERPRESSURE": "/ˈʌn.dərˌprɛʃ.ər/",
  "UNGROUNDED": "/ʌnˈɡraʊn.dɪd/",
  "UNIT": "/ˈjuː.nɪt/",
  "UPGRADE": "/ˈʌp.ɡreɪd/",
  "UTILITY": "/juːˈtɪl.ə.t̬i/",

  // --- V ---
  "VALVE": "/vælv/",
  "VEST": "/vɛst/",
  "VIBRATION": "/vaɪˈbreɪ.ʃən/",
  "VOLATILE": "/ˈvɑː.lə.t̬əl/",
  "VOLTAGE": "/ˈvoʊl.t̬ɪdʒ/",
  "VACUUM": "/ˈvæk.juːm/",
  "VENT": "/vɛnt/",
  "VANE": "/veɪn/",
  "VENTILATING": "/ˈvɛn.t̬ə.leɪ.t̬ɪŋ/",
  "VENTILATE": "/ˈvɛn.t̬ə.leɪt/",
  "VESSEL": "/ˈvɛs.əl/",
  "VISCOSITY": "/vɪsˈkɑː.sə.t̬i/",

  // --- W ---
  "WING": "/wɪŋ/",
  "WHEEL": "/wiːl/",
  "WIRE": "/waɪər/",
  "WARNING": "/ˈwɔːrn.ɪŋ/",
  "WORN": "/wɔːrn/",
  "WET": "/wɛt/",
  "WATER": "/ˈwɔː.tər/",
  "WINDSHIELD": "/ˈwɪnd.ʃiːld/",
  "WIPER": "/ˈwaɪ.pər/",
  "WASHER": "/ˈwɑː.ʃər/",
  "WEIGHT": "/weɪt/",
  "WELD": "/wɛld/",
  "WELL": "/wɛl/",
  "WINGTIP": "/ˈwɪŋ.tɪp/",

  // --- Y ---
  "YAW": "/jɔː/",
  "YOKE": "/joʊk/"
};

/**
 * Clean up a word and attempt to find its Standard American IPA.
 * If word contains multiple parts (hyphenated or spaces), we look up each part
 * and merge them cleanly, ensuring complete robustness.
 */
export function getAmericanIPA(word: string): string {
  if (!word) return "";
  
  const cleanWord = word.trim().toUpperCase();
  
  // Direct match
  if (IPA_DICT[cleanWord]) {
    return IPA_DICT[cleanWord];
  }

  // Treat hyphens or spaces (e.g. "OVERHAUL-PUMP" or "LANDING GEAR")
  const parts = cleanWord.split(/[\s\-]+/);
  if (parts.length > 1) {
    const ipaParts: string[] = [];
    for (const part of parts) {
      if (part) {
        const found = IPA_DICT[part] || guessIPA(part);
        // Strips any outer slashes before merging
        ipaParts.push(found.replace(/^\/|\/$/g, ""));
      }
    }
    return `/${ipaParts.join(" ")}/`;
  }

  // Fallback heuristic guess
  return guessIPA(cleanWord);
}

/**
 * Heuristic phonetic rules engine to generate a reasonable English IPA
 * for any word not explicitly configured in the main dictionary.
 */
function guessIPA(word: string): string {
  const w = word.toLowerCase();
  
  // Standard simple common terminations and vowels mapping
  let api = w;

  // Suffix mappings
  if (api.endsWith("ing")) {
    api = api.slice(0, -3) + "ɪŋ";
  } else if (api.endsWith("able")) {
    api = api.slice(0, -4) + "əbəl";
  } else if (api.endsWith("tion")) {
    api = api.slice(0, -4) + "ʃən";
  } else if (api.endsWith("sion")) {
    api = api.slice(0, -4) + "ʒən";
  } else if (api.endsWith("ment")) {
    api = api.slice(0, -4) + "mənt";
  } else if (api.endsWith("tive")) {
    api = api.slice(0, -4) + "tɪv";
  } else if (api.endsWith("s")) {
    api = api.slice(0, -1) + "z";
  } else if (api.endsWith("ed")) {
    api = api.slice(0, -2) + "t";
  }

  // Replace common characters patterns to matching phonetic symbols
  api = api
    .replace(/ph/g, "f")
    .replace(/sh/g, "ʃ")
    .replace(/ch/g, "tʃ")
    .replace(/th/g, "θ")
    .replace(/ck/g, "k")
    .replace(/ee/g, "iː")
    .replace(/ea/g, "iː")
    .replace(/oo/g, "uː")
    .replace(/ou/g, "aʊ")
    .replace(/ow/g, "oʊ")
    .replace(/ay/g, "eɪ")
    .replace(/ai/g, "eɪ")
    .replace(/oy/g, "ɔɪ")
    .replace(/oi/g, "ɔɪ")
    .replace(/qu/g, "kw")
    .replace(/x/g, "ks")
    .replace(/y/g, "aɪ")
    .replace(/c/g, "k")
    .replace(/g/g, "ɡ");

  // Format as slash delimited standard IPA form
  return `/${api}/`;
}
