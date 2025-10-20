"use client";
import React, { useState, useEffect, useDeferredValue } from "react";
import Web3Modal from "web3modal";
import { ethers } from "ethers";
import imgEth from "../../public/ethereum.webp";
import creator from "../../public/avatar/7748166.jpg";
import Image from "next/image";
const Home = () => {
  const [currentAccount, setCurrentAccount] = useState("");
  const [connect, setConnect] = useState(false);
  const [balance, setBalance] = useState("");

  const failMessage = "Please install MetaMask & connect your MetaMask";
  const successMessge = "Your Account connected Successfully";

  const INFURA_PROJECT_ID = "421f2d6a69e841e38da20ca74cb5f064";

  const provider = new ethers.JsonRpcProvider(`https://sepolia.infura.io/v3/${INFURA_PROJECT_ID}`);

  const cWallet = async () => {
    if (window.ethereum) return console.log(failMessage);
    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });

    setCurrentAccount(accounts[0]);

    window.location.reload();
  };

  //runs when the component loads
  useEffect(() => {
    const checkIfWalletConnected = async () => {
      if (window.ethereum) {
        try {
          const accounts = await window.ethereum.request({
            method: "eth_requestAccounts",
          });
          if (accounts.length) {
            setCurrentAccount(accounts[0]);
          } else {
            console.log(failMessage);
          }
        } catch (error) {
          console.log(error);
        }
      }

      const address = "0x4838B106FCe9647Bdf1E7877BF73cE8B0BAD5f97";
      const balance = await provider.getBalance(address);
      const showBalance = `${ethers.formatEther(balance)} ETH\n`;
      //   console.log(showBalance);
      setBalance(showBalance);
    };
    checkIfWalletConnected();
  }, []);

  useEffect(() => {
    if (window.ethereum) {
      const handleAccountsChanged = async function () {
        const accounts = await window.ethereum.request({
          method: "eth_accounts",
        });
        if (accounts.length) {
          setCurrentAccount(accounts[0]);
        } else {
          setCurrentAccount("");
          window.location.reload();
        }
      };
      //event listener
      window.ethereum.on("accountsChanged", handleAccountsChanged);

      return () => {
        //remove listener
        window.ethereum.removeListener(
          "accountsChanged",
          handleAccountsChanged
        );
      };
    }

    //   window.ethereum.on("accountsChanged", async function () {
    //     const accounts = await window.ethereum.request({
    //       method: "eth_accounts",
    //     });
    //     if (accounts.length) {
    //       setCurrentAccount(accounts[0]);
    //     } else {
    //       window.location.reload(); //runs if no accounts are found means the user disconnected form the metamask
    //     }
    //   });
  }, []);

  return (
    <div className="card-container">
      {!currentAccount ? "" : <span className="pro">PRO</span>}
      <Image src={creator} alt="profile" width={80} height={80} />
      <h3>Check Ether</h3>
      {!currentAccount ? (
        <div>
          <div className="message">
            <p>{failMessage}</p>
          </div>

          <Image
            loading="lazy"
            src={imgEth}
            alt="ether"
            width={100}
            height={100}
          ></Image>
          <p>Welcome to ether account balance checker</p>
        </div>
      ) : (
        <div>
          <h6>
            Verified <span className="tick">✔</span>
          </h6>
          <p>
            Ether account and balace Checker <br />
            Find account details
          </p>
          <div className="buttons">
            <button className="primary ghost" onClick={() => {}}>
              Ether Account Details
            </button>
          </div>
        </div>
      )}

      {!currentAccount && !connect ? (
        <div className="buttons">
          <button className="primary" onClick={() => cWallet()}>
            Connect Wallet
          </button>
        </div>
      ) : (
        <div className="skills">
          <h6>Your Ether</h6>
          <ul>
            <li>Account</li>
            <li>{currentAccount}</li>
            <li>Balance</li>
            <li>{balance}</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Home;
