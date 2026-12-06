import { Box, Text } from "@chakra-ui/react";
import React from "react";

// ご提示いただいたオリジナルのHTMLコード（一切改変なし）
const RAW_ADS = {
  // 計算結果直下: A8.net バナー（728x90）
  inline: `<a href="https://px.a8.net/svt/ejp?a8mat=4B1VU1+B1PMF6+CO4+6L9O1" rel="nofollow">
<img border="0" width="728" height="90" alt="" src="https://www29.a8.net/svt/bgt?aid=260428393668&wid=003&eno=01&mid=s00000001642001107000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www16.a8.net/0.gif?a8mat=4B1VU1+B1PMF6+CO4+6L9O1" alt="">`,

  // コンテンツ末尾: デザインAC バナー（728x90）
  footer: `<a href="https://www.design-ac.net/#a_aid=bbspa58a7wgqd&amp;a_bid=1c06c735" target="_blank"><img src="//acworks.postaffiliatepro.com/accounts/default1/g5bueh/1c06c735.jpg" alt="無料デザインテンプレートなら【デザインAC】" title="無料デザインテンプレートなら【デザインAC】" width="728" height="90" /></a><img style="border:0" src="https://acworks.postaffiliatepro.com/scripts/g5iueh?a_aid=bbspa58a7wgqd&amp;a_bid=1c06c735" width="1" height="1" alt="" />`,

  // サイドバー最下部: A8.net バナー（200x200）
  sidebar: `<a href="https://px.a8.net/svt/ejp?a8mat=4B1VU1+B1PMF6+CO4+674EP" rel="nofollow">
<img border="0" width="200" height="200" alt="" src="https://www26.a8.net/svt/bgt?aid=260428393668&wid=003&eno=01&mid=s00000001642001041000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www13.a8.net/0.gif?a8mat=4B1VU1+B1PMF6+CO4+674EP" alt="">`,
};

/**
 * 広告バナー表示コンポーネント
 * ASP規約（コード改変禁止）に準拠し、提示コードをそのまま出力します。
 * @param {string} position - 'sidebar' | 'inline' | 'footer'
 */
const Ad = ({ position = "footer" }) => {
  const adHtml = RAW_ADS[position];

  if (!adHtml) {
    return null;
  }

  const marginY = position === "footer" ? 6 : position === "inline" ? 4 : 2;

  return (
    <Box w="100%" display="flex" justifyContent="center" my={marginY}>
      <Box position="relative" display="inline-block" maxW="100%">
        {/* 景表法対応 PRラベル */}
        <Text
          position="absolute"
          top="0"
          left="0"
          bg="rgba(0,0,0,0.65)"
          color="white"
          fontSize="10px"
          fontWeight="bold"
          px={1.5}
          py={0.5}
          borderBottomRightRadius="md"
          zIndex={2}
          letterSpacing="wider"
          pointerEvents="none"
        >
          PR
        </Text>

        {/* 広告コード（無改変でレンダリング） */}
        <div
          className="flex justify-center [&_img]:max-w-full [&_img]:h-auto"
          dangerouslySetInnerHTML={{ __html: adHtml }}
        />
      </Box>
    </Box>
  );
};

export default Ad;
