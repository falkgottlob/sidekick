#!/usr/bin/env sh

KEY_CHAIN=build.keychain
SIDEKICK_P12=sidekick.p12

echo $CERT_OSX | base64 --decode > $SIDEKICK_P12

security create-keychain -p actions $KEY_CHAIN

security default-keychain -s $KEY_CHAIN

security unlock-keychain -p actions $KEY_CHAIN

security import $SIDEKICK_P12 -k $KEY_CHAIN -P $CERT_PWD -T /usr/bin/codesign

security set-key-partition-list -S apple-tool:,apple: -s -k actions $KEY_CHAIN

security find-identity -v -p codesigning
#/usr/bin/codesign --force -s GDXA6SNN9D ./out/make/* -v

rm -fr *.p12
