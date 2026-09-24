import { Box, Text, Flex } from "@chakra-ui/react";
import React from "react";
import { PiMegaphoneLight } from "react-icons/pi";

/**
 * 広告バナー表示コンポーネント
 * @param {string} position - 'sidebar' | 'inline' | 'footer'
 * @param {string} label - 表示ラベル（ダミー用）
 * @param {string} sizeText - サイズ目安（ダミー用）
 */
const Ad = ({ position = "footer", label, sizeText }) => {
  // ツール直下（inline）: A8.net バナー（728x90）
  if (position === "inline") {
    return (
      <Box w="100%" display="flex" justifyContent="center" my={4}>
        <Box position="relative" display="inline-block" maxW="100%">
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
          <div className="overflow-hidden rounded-md shadow-sm border border-gray-100 flex justify-center bg-white">
            <a
              href="https://px.a8.net/svt/ejp?a8mat=4B1VU1+B1PMF6+CO4+6L9O1"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="block"
            >
              <img
                border="0"
                width="728"
                height="90"
                alt=""
                src="https://www29.a8.net/svt/bgt?aid=260428393668&wid=003&eno=01&mid=s00000001642001107000&mc=1"
                className="max-w-full h-auto object-contain block"
              />
            </a>
            <img
              border="0"
              width="1"
              height="1"
              src="https://www16.a8.net/0.gif?a8mat=4B1VU1+B1PMF6+CO4+6L9O1"
              alt=""
              style={{ border: 0, display: "none" }}
            />
          </div>
        </Box>
      </Box>
    );
  }

  // コンテンツ末尾（footer）: デザインAC バナー
  if (position === "footer") {
    return (
      <Box w="100%" display="flex" justifyContent="center" my={6}>
        <Box position="relative" display="inline-block" maxW="100%">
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
          <div className="overflow-hidden rounded-md shadow-sm border border-gray-100 flex justify-center bg-white">
            <a
              href="https://www.design-ac.net/#a_aid=bbspa58a7wgqd&a_bid=1c06c735"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="block"
            >
              <img
                src="//acworks.postaffiliatepro.com/accounts/default1/g5bueh/1c06c735.jpg"
                alt="無料デザインテンプレートなら【デザインAC】"
                title="無料デザインテンプレートなら【デザインAC】"
                width="728"
                height="90"
                className="max-w-full h-auto object-contain block"
              />
            </a>
            <img
              style={{ border: 0, display: "none" }}
              src="https://acworks.postaffiliatepro.com/scripts/g5iueh?a_aid=bbspa58a7wgqd&a_bid=1c06c735"
              width="1"
              height="1"
              alt=""
            />
          </div>
        </Box>
      </Box>
    );
  }

  // サイドバー最下部（sidebar）: A8.net 200x200 バナー
  if (position === "sidebar") {
    return (
      <Box w="100%" display="flex" justifyContent="center" my={2}>
        <Box position="relative" display="inline-block" maxW="100%">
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
          <div className="overflow-hidden rounded-md shadow-sm border border-gray-200 flex justify-center bg-white">
            <a
              href="https://px.a8.net/svt/ejp?a8mat=4B1VU1+B1PMF6+CO4+674EP"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="block"
            >
              <img
                border="0"
                width="200"
                height="200"
                alt=""
                src="https://www26.a8.net/svt/bgt?aid=260428393668&wid=003&eno=01&mid=s00000001642001041000&mc=1"
                className="max-w-full h-auto object-contain block"
              />
            </a>
            <img
              border="0"
              width="1"
              height="1"
              src="https://www13.a8.net/0.gif?a8mat=4B1VU1+B1PMF6+CO4+674EP"
              alt=""
              style={{ border: 0, display: "none" }}
            />
          </div>
        </Box>
      </Box>
    );
  }

  return null;
};

export default Ad;
