'use client';

import Lottie from 'react-lottie-player';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollAnimation } from '@/components/ui/scroll-animation';
import { useEffect, useState } from 'react';

export function FeatureCard({ feature, index }) {
  const [animationData, setAnimationData] = useState(null);

  useEffect(() => {
    fetch(feature.lottieUrl)
      .then((response) => response.json())
      .then((data) => setAnimationData(data));
  }, [feature.lottieUrl]);

  return (
    <ScrollAnimation key={feature.title} delay={0.2 + index * 0.1} whileHover={{ scale: 1.05, y: -5 }}>
      <Card className="bg-card/50 hover:bg-card transition-colors duration-300 h-full">
        <CardHeader className="flex flex-row items-center gap-4">
          {animationData && (
            <Lottie
              loop
              animationData={animationData}
              play
              style={{ width: 50, height: 50 }}
            />
          )}
          <CardTitle>{feature.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">{feature.description}</p>
        </CardContent>
      </Card>
    </ScrollAnimation>
  );
}
