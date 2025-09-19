const User = require('../models/User');
const { constants } = require('../constants/constants');

// Predefined VPN configurations
const vpnConfigs = [
  {
    country: "Germany",
    configs: [
      "vless://9455a3a8-bc7b-4577-bef5-7a8757fdda13@69.84.182.90:8880?security=none&encryption=none&host=Suddjsbsj.parspack.com.tr.&type=httpupgrade#%DA%A9%D8%A7%D9%86%D9%81%DB%8C%DA%AF%20%D8%B3%D8%B1%DB%8C%D8%B9%20%D9%88%20%D8%A7%D8%B1%D8%B2%D8%A7%D9%86%20%D9%87%D9%85%D8%B1%D8%A7%D9%87%20%D8%AA%D8%B3%D8%AA%20%F0%9F%87%A9%F0%9F%87%AA%20%40V2ray_persian21",
      "vless://00134d22-e7bc-4690-860a-05d2be0f6f06@sss31842.tas-bazi.com:443?mode=stream-one&path=%2Fxhttp&security=none&encryption=none&type=xhttp#%DA%A9%D8%A7%D9%86%D9%81%DB%8C%DA%AF%20%D8%B3%D8%B1%DB%8C%D8%B9%20%D9%88%20%D8%A7%D8%B1%D8%B2%D8%A7%D9%86%20%D9%87%D9%85%D8%B1%D8%A7%D9%87%20%D8%AA%D8%B3%D8%AA%20%F0%9F%87%A9%F0%9F%87%AA%20%40V2ray_persian21"
    ]
  },
  {
    country: "USA",
    configs: [
      "ss://Y2hhY2hhMjAtaWV0Zi1wb2x5MTMwNTpRQ1hEeHVEbFRUTUQ3anRnSFVqSW9q@45.87.175.175:8080#%D9%81%DB%8C%D9%84%D8%AA%D8%B1%D8%B4%DA%A9%D9%86%20%D9%86%D8%A7%D9%85%D8%AD%D8%AF%D9%88%D8%AF%2080%D8%AA%20%3D%C2%BB%20%DA%A9%D8%A7%D9%86%D8%A7%D9%84%20%D9%85%D8%A7V2ray_persian21%40%E2%9C%85",
      "vless://2cf5523e-c4e2-4e97-be1f-b9b7d356c140@172.67.188.18:80?path=%2Faioproxybot%2F8.215.59.6-443&security=none&encryption=none&host=aio.loophole.Biz.iD&type=ws#%DA%86%D9%86%D9%84%20%D9%85%D8%A7%20%40V2ray_persian21%E2%9C%85",
      "vless://e4824193-4f54-453b-d037-88368e85ef0e@185.236.232.129:8880?mode=gun&security=none&encryption=none&type=grpc#%D9%81%DB%8C%D9%84%D8%AA%D8%B1%D8%B4%DA%A9%D9%86%20%D9%86%D8%A7%D9%85%D8%AD%D8%AF%D9%88%D8%AF%2080%D8%AA%20%3D%C2%BB%20%DA%A9%D8%A7%D9%86%D8%A7%D9%84%20%D9%85%D8%A7V2ray_persian21%40%E2%9C%85",
      "vless://Parsashonam-304@[2a01:4f8:1c1a:dc2b::1]:8888?security=none&encryption=none&headerType=none&type=tcp#%DA%86%D9%86%D9%84%20%D9%85%D8%A7%20%40V2ray_persian21%E2%9C%85",
      "vless://e4824193-4f54-453b-d037-88368e85ef0e@185.236.232.120:8880?mode=gun&security=none&encryption=none&type=grpc#%D9%81%DB%8C%D9%84%D8%AA%D8%B1%D8%B4%DA%A9%D9%86%20%D9%86%D8%A7%D9%85%D8%AD%D8%AF%D9%88%D8%AF%2080%D8%AA%20%3D%C2%BB%20%DA%A9%D8%A7%D9%86%D8%A7%D9%84%20%D9%85%D8%A7V2ray_persian21%40%E2%9C%85"
    ]
  },
  {
    country: "Iran",
    configs: [
      "vless://43fbd4b6-0e35-4b6f-9ed2-8fe95be28bf5@sss29026.tas-bazi.com:443?mode=stream-one&path=%2Fsc&security=none&encryption=none&type=xhttp#%F0%9D%97%9D%F0%9D%97%BC%F0%9D%97%B6%F0%9D%97%BB%20%E2%9E%A0%20%40V2ray_persian21%20%7C%20%DA%A9%D8%A7%D9%86%D8%A7%D9%84%20%D9%85%D8%A7%20%F0%9F%87%AE%F0%9F%87%B7",
      "vless://f9f1ed42-9943-4121-9408-8fbe766343ae@m5a.vip784.com:33801?security=none&encryption=none&host=varzesh3.ir&headerType=http&type=tcp#%F0%9D%97%9D%F0%9D%97%BC%F0%9D%97%B6%F0%9D%97%BB%20%E2%9E%A0%20%40V2ray_persian21%20%7C%20%DA%A9%D8%A7%D9%86%D8%A7%D9%84%20%D9%85%D8%A7%20%F0%9F%87%AE%F0%9F%87%B7",
      "vless://Parsashonam-304@185.146.173.39:8880?path=%2FParsashonam-Parsashonam-Parsashonam%2F%3Fed%3D2056&security=none&encryption=none&host=De.Parsashonam.CfD.&type=httpupgrade#%F0%9D%97%9D%F0%9D%97%BC%F0%9D%97%B6%F0%9D%97%BB%20%E2%9E%A0%20%40V2ray_persian21%20%7C%20%DA%A9%D8%A7%D9%86%D8%A7%D9%84%20%D9%85%D8%A7%20%F0%9F%87%AE%F0%9F%87%B7",
      "vless://Parsashonam-304@91.99.16.244:443?mode=auto&path=%2FParsashonam-Parsashonam-Parsashonam-Parsashonam-Parsashonam-Parsashonam-Parsashonam-Parsashonam-Parsashonam-Parsashonam-Parsashonam-Parsashonam-Parsashonam-Parsashonam-Parsashonam-Parsashonam-Parsashonam-Parsashonam&security=reality&encryption=none&pbk=sa5RHNjAAD3hYv4OU_YYU08gRUsmPs5JdZES5Xy3pn8&fp=chrome&spx=%2F&type=xhttp&sni=Google.com&sid=61e683d41fdb#%DA%86%D9%86%D9%84%20%D9%85%D8%A7%20%40V2ray_persian21%E2%9C%85"
    ]
  }
];

// Predefined INTROMSG
const introMsg = [
  {
    question: "How to connect to the VPN?",
    answer: "Use an OpenVPN or V2Ray client, import the provided config, and connect to the server."
  },
  {
    question: "Which countries are supported?",
    answer: "Available configurations include servers in Germany, Iran, and other locations."
  }
];

const registerDevice = async (req, res, next) => {
  const { deviceId } = req.body;

  // Basic validation
  if (!deviceId) {
    return res.status(constants.VALIDATION_ERROR).json({
      status: 'error',
      code: constants.VALIDATION_ERROR,
      msg: 'deviceId is required'
    });
  }

  try {
    // Check if deviceId already exists
    let user = await User.findOne({ deviceId });
    if (!user) {
      // Create new user if not exists
      user = new User({ deviceId });
      await user.save();
    }

    res.status(201).json({
      status: 'success',
      code: 201,
      msg: {
        deviceId: user.deviceId,
        configList: vpnConfigs,
        DATEjOINED: user.createdAt,
        INTROMSG: introMsg
      }
    });
  } catch (err) {
    return res.status(constants.SERVER_ERROR).json({
      status: 'error',
      code: constants.SERVER_ERROR,
      msg: err.message || 'Internal Server Error'
    });
  }
};

module.exports = {
  registerDevice
};