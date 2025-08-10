/** @type {import('next').NextConfig} */

const nextConfig = {};

module.exports = {
  env: {
    BASE_URL: "https://devf.redcliffelabs.com",
    API_URL: "https://apidev.redcliffelabs.com",
    SEARCH_URL: "https://apidev.redcliffelabs.com",
    CMS_URL: "https://cmsdev.redcliffelabs.com",
    GENERATE_LEAD: "https://leaddev.redcliffelabs.com/",
    CMS_TOKEN_BC:
      "5e6dae3556d1fafe77e54ffd84f5c4fcab1f01bebbf285444aa7db1d742a7e0e262209196b50ccb5078f9672bc7a955a013f1674c1a37a57148a240454f0fd8507db40024a0d758ed79de903643ffa907a95361284f2fa320e256c2ea2e081135362dc45087a9fefc627b0eaa168bfe2d947271a5af64bd1763942aa1bd26b24",
  },
  eslint: { ignoreDuringBuilds: true },
  optimizeFonts: false,

  reactStrictMode: true,
  images: {
    domains: [
      "redcliffelabsbackend.s3.amazonaws.com",
      "staticredcliffelabs.s3.amazonaws.com",
      "staticcdn.redcliffelabs.com",
      "redcliffelabs.com",
      "cmslp.s3.ap-south-1.amazonaws.com",
      "cms-lp.s3.ap-south-1.amazonaws.com",
      "lpcms.s3.ap-south-1.amazonaws.com",
      "static.redcliffelabs.com",
      "redcliffelabsbackenddev.s3.amazonaws.com",
      "rclfrontend-ecs-services-795443428.ap-south-1.elb.amazonaws.com",
      "static-redcliffelabs.s3.amazonaws.com",
      "media-cdn.redcliffelabs.com",
      "check.redcliffelabs.com",
    ],
  },

  webpack: (config) => {
    config.module.rules.push({
      test: /.svg$/,
      use: ["@svgr/webpack"],
    });
    config.resolve.alias.canvas = false;
    return config;
  },

  async redirects() {
    return [
      {
        source: "/health-checkup-packages",
        destination: "/delhi/package",
        permanent: true,
      },
      {
        source: "/health-checkup-packages/:slug",
        destination: "/delhi/package",
        permanent: true,
      },
      {
        source: "/afp",
        destination: "/alpha-fetoprotein-afp-tumor-maker",
        permanent: true,
      },
      {
        source: "/:city/tests/afp",
        destination: "/:city/tests/alpha-fetoprotein-afp-tumor-maker",
        permanent: true,
      },
      {
        source: "/:city/package/afp",
        destination: "/:city/tests/alpha-fetoprotein-afp-tumor-maker",
        permanent: true,
      },
      {
        source: "/alphafetoprotein-afp",
        destination: "/alpha-fetoprotein-afp-maternal-marker",
        permanent: true,
      },
      {
        source: "/:city/tests/alphafetoprotein-afp",
        destination: "/:city/tests/alpha-fetoprotein-afp-maternal-marker",
        permanent: true,
      },
      {
        source: "/:city/package/alphafetoprotein-afp",
        destination: "/:city/tests/alpha-fetoprotein-afp-maternal-marker",
        permanent: true,
      },
      {
        source: "/bile-acidstotal",
        destination: "/bile-acids-total",
        permanent: true,
      },
      {
        source: "/:city/tests/bile-acidstotal",
        destination: "/:city/tests/bile-acids-total",
        permanent: true,
      },
      {
        source: "/:city/package/bile-acidstotal",
        destination: "/:city/tests/bile-acids-total",
        permanent: true,
      },
      {
        source: "/fever-screening-package",
        destination: "/fever-package-essential",
        permanent: true,
      },
      {
        source: "/:city/tests/fever-screening-package",
        destination: "/:city/package/fever-package-essential",
        permanent: true,
      },
      {
        source: "/:city/package/fever-screening-package",
        destination: "/:city/package/fever-package-essential",
        permanent: true,
      },
      {
        source: "/smart-full-body-checkup-vitamin-screening",
        destination: "/smart-plus-full-body-checkup-vitamin-screening",
        permanent: true,
      },
      {
        source: "/:city/tests/smart-full-body-checkup-vitamin-screening",
        destination:
          "/:city/package/smart-plus-full-body-checkup-vitamin-screening",
        permanent: true,
      },
      {
        source: "/:city/package/smart-full-body-checkup-vitamin-screening",
        destination:
          "/:city/package/smart-plus-full-body-checkup-vitamin-screening",
        permanent: true,
      },
      {
        source: "/smart-full-body-checkup-with-hba1c",
        destination: "/fit-india-full-body-checkup  ",
        permanent: true,
      },
      {
        source: "/:city/tests/smart-full-body-checkup-with-hba1c",
        destination: "/:city/package/fit-india-full-body-checkup  ",
        permanent: true,
      },
      {
        source: "/:city/package/smart-full-body-checkup-with-hba1c",
        destination: "/:city/package/fit-india-full-body-checkup  ",
        permanent: true,
      },
      {
        source: "/one-plus-one-smart-full-body-checkup-with-hba1c",
        destination: "/one-plus-one-fit-india-full-body-checkup",
        permanent: true,
      },
      {
        source: "/:city/tests/one-plus-one-smart-full-body-checkup-with-hba1c",
        destination: "/:city/package/one-plus-one-fit-india-full-body-checkup",
        permanent: true,
      },
      {
        source:
          "/:city/package/one-plus-one-smart-full-body-checkup-with-hba1c",
        destination: "/:city/package/one-plus-one-fit-india-full-body-checkup",
        permanent: true,
      },
      {
        source: "/one-plus-one-smart-full-body-with-vitamin-screening",
        destination:
          "/one-plus-one-swasth-bharat-full-body-checkup-with-vitamin-screening",
        permanent: true,
      },
      {
        source:
          "/:city/tests/one-plus-one-smart-full-body-with-vitamin-screening",
        destination:
          "/:city/package/one-plus-one-swasth-bharat-full-body-checkup-with-vitamin-screening",
        permanent: true,
      },
      {
        source:
          "/:city/package/one-plus-one-smart-full-body-with-vitamin-screening",
        destination:
          "/:city/package/one-plus-one-swasth-bharat-full-body-checkup-with-vitamin-screening",
        permanent: true,
      },
      {
        source: "/smart-full-body-checkup-malaria-test",
        destination: "/fever-package-advance",
        permanent: true,
      },
      {
        source: "/:city/tests/smart-full-body-checkup-malaria-test",
        destination: "/:city/package/fever-package-advance",
        permanent: true,
      },
      {
        source: "/:city/package/smart-full-body-checkup-malaria-test",
        destination: "/:city/package/fever-package-advance",
        permanent: true,
      },
      {
        source: "/smart-full-body-checkup-triple-marker-test",
        destination: "/triple-marker-test",
        permanent: true,
      },
      {
        source: "/:city/package/smart-full-body-checkup-triple-marker-test",
        destination: "/:city/tests/triple-marker-test",
        permanent: true,
      },
      {
        source: "/:city/tests/smart-full-body-checkup-triple-marker-test",
        destination: "/:city/tests/triple-marker-test",
        permanent: true,
      },
      {
        source: "/health-screening-package",
        destination: "/one-plus-one-health-screening-package",
        permanent: true,
      },
      {
        source: "/:city/package/health-screening-package",
        destination: "/:city/package/one-plus-one-health-screening-package",
        permanent: true,
      },
      {
        source: "/:city/tests/health-screening-package",
        destination: "/:city/package/one-plus-one-health-screening-package",
        permanent: true,
      },
      {
        source: "/routine-health-checkup-package",
        destination: "/smart-full-body-checkup",
        permanent: true,
      },
      {
        source: "/:city/package/routine-health-checkup-package",
        destination: "/:city/package/smart-full-body-checkup",
        permanent: true,
      },
      {
        source: "/:city/tests/routine-health-checkup-package",
        destination: "/:city/package/smart-full-body-checkup",
        permanent: true,
      },
      {
        source: "/vitality-plus-package",
        destination: "/vital-screening-package",
        permanent: true,
      },
      {
        source: "/:city/package/vitality-plus-package",
        destination: "/:city/package/vital-screening-package",
        permanent: true,
      },
      {
        source: "/:city/tests/vitality-plus-package",
        destination: "/:city/package/vital-screening-package",
        permanent: true,
      },
      {
        source: "/kft-urine-routine",
        destination: "/prime-full-body-checkup",
        permanent: true,
      },
      {
        source: "/:city/package/kft-urine-routine",
        destination: "/:city/package/prime-full-body-checkup",
        permanent: true,
      },
      {
        source: "/:city/tests/kft-urine-routine",
        destination: "/:city/package/prime-full-body-checkup",
        permanent: true,
      },
      {
        source: "/vitamin-profile-test",
        destination: "/vitamin-d-vitamin-b12-test",
        permanent: true,
      },
      {
        source: "/:city/package/vitamin-profile-test",
        destination: "/:city/package/vitamin-d-vitamin-b12-test",
        permanent: true,
      },
      {
        source: "/:city/tests/vitamin-profile-test",
        destination: "/:city/package/vitamin-d-vitamin-b12-test",
        permanent: true,
      },
      {
        source: "/smart-full-body-checkup-vitamin-screening",
        destination: "/smart-plus-full-body-checkup-vitamin-screening",
        permanent: true,
      },
      {
        source: "/:city/tests/smart-full-body-checkup-vitamin-screening",
        destination:
          "/:city/package/smart-plus-full-body-checkup-vitamin-screening",
        permanent: true,
      },
      {
        source: "/:city/package/smart-full-body-checkup-vitamin-screening",
        destination:
          "/:city/package/smart-plus-full-body-checkup-vitamin-screening",
        permanent: true,
      },
      {
        source: "/smart-full-body-checkup-with-hba1c",
        destination: "/fit-india-full-body-checkup  ",
        permanent: true,
      },
      {
        source: "/:city/tests/smart-full-body-checkup-with-hba1c",
        destination: "/:city/package/fit-india-full-body-checkup  ",
        permanent: true,
      },
      {
        source: "/:city/package/smart-full-body-checkup-with-hba1c",
        destination: "/:city/package/fit-india-full-body-checkup  ",
        permanent: true,
      },
      {
        source: "/one-plus-one-smart-full-body-checkup-with-hba1c",
        destination: "/one-plus-one-fit-india-full-body-checkup",
        permanent: true,
      },
      {
        source: "/:city/tests/one-plus-one-smart-full-body-checkup-with-hba1c",
        destination: "/:city/package/one-plus-one-fit-india-full-body-checkup",
        permanent: true,
      },
      {
        source:
          "/:city/package/one-plus-one-smart-full-body-checkup-with-hba1c",
        destination: "/:city/package/one-plus-one-fit-india-full-body-checkup",
        permanent: true,
      },
      {
        source: "/one-plus-one-smart-full-body-with-vitamin-screening",
        destination:
          "/one-plus-one-swasth-bharat-full-body-checkup-with-vitamin-screening",
        permanent: true,
      },
      {
        source:
          "/:city/tests/one-plus-one-smart-full-body-with-vitamin-screening",
        destination:
          "/:city/package/one-plus-one-swasth-bharat-full-body-checkup-with-vitamin-screening",
        permanent: true,
      },
      {
        source:
          "/:city/package/one-plus-one-smart-full-body-with-vitamin-screening",
        destination:
          "/:city/package/one-plus-one-swasth-bharat-full-body-checkup-with-vitamin-screening",
        permanent: true,
      },
      {
        source: "/smart-full-body-checkup-malaria-test",
        destination: "/fever-package-advance",
        permanent: true,
      },
      {
        source: "/:city/tests/smart-full-body-checkup-malaria-test",
        destination: "/:city/package/fever-package-advance",
        permanent: true,
      },
      {
        source: "/:city/package/smart-full-body-checkup-malaria-test",
        destination: "/:city/package/fever-package-advance",
        permanent: true,
      },
      {
        source: "/smart-full-body-checkup-triple-marker-test",
        destination: "/triple-marker-test",
        permanent: true,
      },
      {
        source: "/:city/package/smart-full-body-checkup-triple-marker-test",
        destination: "/:city/tests/triple-marker-test",
        permanent: true,
      },
      {
        source: "/:city/tests/smart-full-body-checkup-triple-marker-test",
        destination: "/:city/tests/triple-marker-test",
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        source: "/:all*(ttf|otf|woff|woff2)",
        headers: [
          {
            key: "Cache-control",
            value: "public, immutable, max-age=31536000",
          },
        ],
      },
    ];
  },
};
