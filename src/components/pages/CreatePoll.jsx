import React, { useState } from 'react'
import { ArrowLeft, Plus, Trash2, Code, Rocket, Shield } from 'lucide-react'
import Button from '../ui/Button'
import Card from '../ui/Card'
import Input from '../ui/Input'
import CodePreview from '../ui/CodePreview'

const CreatePoll = ({ onBack, onDeploy }) => {
  const [step, setStep] = useState(1)
  const [pollData, setPollData] = useState({
    title: '',
    question: '',
    options: ['', ''],
    gitRepo: '',
  })
  const [isDeploying, setIsDeploying] = useState(false)

  const addOption = () => {
    setPollData(prev => ({
      ...prev,
      options: [...prev.options, '']
    }))
  }

  const removeOption = (index) => {
    if (pollData.options.length > 2) {
      setPollData(prev => ({
        ...prev,
        options: prev.options.filter((_, i) => i !== index)
      }))
    }
  }

  const updateOption = (index, value) => {
    setPollData(prev => ({
      ...prev,
      options: prev.options.map((opt, i) => i === index ? value : opt)
    }))
  }

  const handleDeploy = async () => {
    setIsDeploying(true)
    // Simulate deployment process
    await new Promise(resolve => setTimeout(resolve, 3000))
    setIsDeploying(false)
    onDeploy()
  }

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <Card className="p-6">
            <h3 className="text-xl font-semibold text-white mb-6">Poll Configuration</h3>
            <div className="space-y-4">
              <Input
                label="Poll Title"
                value={pollData.title}
                onChange={(e) => setPollData(prev => ({ ...prev, title: e.target.value }))}
                placeholder="Enter a descriptive title for your poll"
              />
              <Input
                label="Poll Question"
                value={pollData.question}
                onChange={(e) => setPollData(prev => ({ ...prev, question: e.target.value }))}
                placeholder="What question do you want to ask?"
                isTextarea
              />
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Answer Options
                </label>
                <div className="space-y-2">
                  {pollData.options.map((option, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Input
                        value={option}
                        onChange={(e) => updateOption(index, e.target.value)}
                        placeholder={`Option ${index + 1}`}
                        className="flex-1"
                      />
                      {pollData.options.length > 2 && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => removeOption(index)}
                          className="p-2"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
                <Button variant="outline" onClick={addOption} className="mt-2">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Option
                </Button>
              </div>
              <Input
                label="Git Repository (Optional)"
                value={pollData.gitRepo}
                onChange={(e) => setPollData(prev => ({ ...prev, gitRepo: e.target.value }))}
                placeholder="https://github.com/username/repo"
              />
            </div>
          </Card>
        )
      case 2:
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-xl font-semibold text-white mb-4">Generated Anchor Program</h3>
              <CodePreview
                language="rust"
                code={`use anchor_lang::prelude::*;

declare_id!("Fg6PaFpoGXkYsidMpWTK6W2BeZ7FEfcYkg476zPFsLnS");

#[program]
pub mod poll_program {
    use super::*;
    
    pub fn create_poll(
        ctx: Context<CreatePoll>,
        question: String,
        options: Vec<String>,
    ) -> Result<()> {
        let poll = &mut ctx.accounts.poll;
        poll.creator = ctx.accounts.creator.key();
        poll.question = question;
        poll.options = options;
        poll.votes = vec![0; options.len()];
        poll.created_at = Clock::get()?.unix_timestamp;
        Ok(())
    }
    
    pub fn vote(ctx: Context<Vote>, option_index: u8) -> Result<()> {
        let poll = &mut ctx.accounts.poll;
        require!(
            option_index < poll.options.len() as u8,
            ErrorCode::InvalidOption
        );
        poll.votes[option_index as usize] += 1;
        Ok(())
    }
}

#[derive(Accounts)]
pub struct CreatePoll<'info> {
    #[account(
        init,
        payer = creator,
        space = 8 + 1000
    )]
    pub poll: Account<'info, Poll>,
    #[account(mut)]
    pub creator: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[account]
pub struct Poll {
    pub creator: Pubkey,
    pub question: String,
    pub options: Vec<String>,
    pub votes: Vec<u64>,
    pub created_at: i64,
}`}
              />
            </Card>
            <Card className="p-6">
              <h3 className="text-xl font-semibold text-white mb-4">React UI Component</h3>
              <CodePreview
                language="javascript"
                code={`import React, { useState, useEffect } from 'react';
import { useConnection, useWallet } from '@solana/wallet-adapter-react';
import { PublicKey } from '@solana/web3.js';

export default function PollVoting() {
  const { connection } = useConnection();
  const { publicKey, sendTransaction } = useWallet();
  const [poll, setPoll] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);
  
  useEffect(() => {
    // Load poll data from blockchain
    loadPollData();
  }, []);
  
  const loadPollData = async () => {
    // Fetch poll data from program
    const pollData = {
      question: "${pollData.question}",
      options: ${JSON.stringify(pollData.options, null, 2)},
      votes: [0, 0] // Initial vote counts
    };
    setPoll(pollData);
  };
  
  const handleVote = async () => {
    if (!publicKey || selectedOption === null) return;
    
    try {
      // Create and send vote transaction
      console.log(\`Voting for option \${selectedOption}\`);
      // Transaction logic here
    } catch (error) {
      console.error('Vote failed:', error);
    }
  };
  
  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">
        ${pollData.title}
      </h1>
      <p className="text-gray-600 mb-6">{poll?.question}</p>
      
      <div className="space-y-3">
        {poll?.options.map((option, index) => (
          <button
            key={index}
            onClick={() => setSelectedOption(index)}
            className={\`w-full p-4 text-left border rounded-lg \${
              selectedOption === index 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-300'
            }\`}
          >
            {option}
          </button>
        ))}
      </div>
      
      <button
        onClick={handleVote}
        disabled={!publicKey || selectedOption === null}
        className="mt-6 w-full bg-blue-500 text-white py-3 rounded-lg"
      >
        Submit Vote
      </button>
    </div>
  );
}`}
              />
            </Card>
          </div>
        )
      case 3:
        return (
          <Card className="p-6">
            <h3 className="text-xl font-semibold text-white mb-6">Deploy to Solana</h3>
            <div className="space-y-6">
              <div className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-4">
                <h4 className="font-medium text-blue-300 mb-2">Deployment Summary</h4>
                <div className="space-y-2 text-sm text-gray-300">
                  <div className="flex justify-between">
                    <span>Poll Title:</span>
                    <span className="text-white">{pollData.title}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Options:</span>
                    <span className="text-white">{pollData.options.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Network:</span>
                    <span className="text-white">Solana Devnet</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Cost:</span>
                    <span className="text-white">~0.01 SOL</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Code className="w-5 h-5 text-purple-400" />
                  <span className="text-gray-300">Anchor program compiled and ready</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Shield className="w-5 h-5 text-green-400" />
                  <span className="text-gray-300">Build metadata will be generated</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Rocket className="w-5 h-5 text-blue-400" />
                  <span className="text-gray-300">React UI ready for deployment</span>
                </div>
              </div>
              
              <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-4">
                <p className="text-yellow-300 text-sm">
                  <strong>Note:</strong> This will deploy to Solana Devnet. For mainnet deployment, 
                  ensure you have sufficient SOL balance and review all code thoroughly.
                </p>
              </div>
            </div>
          </Card>
        )
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>
        <h1 className="text-3xl font-bold text-white">Create Poll dApp</h1>
      </div>

      <div className="flex items-center space-x-4 mb-6">
        {[1, 2, 3].map((stepNum) => (
          <React.Fragment key={stepNum}>
            <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
              step >= stepNum ? 'bg-purple-500 text-white' : 'bg-gray-600 text-gray-300'
            }`}>
              {stepNum}
            </div>
            {stepNum < 3 && (
              <div className={`h-0.5 w-12 ${
                step > stepNum ? 'bg-purple-500' : 'bg-gray-600'
              }`} />
            )}
          </React.Fragment>
        ))}
      </div>

      {renderStepContent()}

      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={() => setStep(Math.max(1, step - 1))}
          disabled={step === 1}
        >
          Previous
        </Button>
        {step < 3 ? (
          <Button
            onClick={() => setStep(step + 1)}
            disabled={step === 1 && (!pollData.title || !pollData.question || pollData.options.some(opt => !opt))}
          >
            Next
          </Button>
        ) : (
          <Button
            onClick={handleDeploy}
            disabled={isDeploying}
            className="bg-gradient-to-r from-purple-500 to-blue-500"
          >
            {isDeploying ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Deploying...
              </>
            ) : (
              <>
                <Rocket className="w-4 h-4 mr-2" />
                Deploy to Solana
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  )
}

export default CreatePoll