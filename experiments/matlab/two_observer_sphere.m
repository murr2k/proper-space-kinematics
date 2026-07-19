% two_observer_sphere.m  (corrected concept, v3)
%
% Homogeneous coordinate densification. The sphere holds a constant volume
% *within the coordinate space* -- a constant PROPORTION of the coordinate
% cube -- so the sphere and the cube shrink TOGETHER, by the same factor
% a(rho)=rho^(-1/3), as coordinate density rises. The shrinkage is visible
% only against a separate ABSOLUTE ("God's") frame that does not densify.
% The sphere only "appears" to shrink; its volume within the cube is invariant.
%
%   God's-eye (physical/absolute): fixed absolute frame; the coordinate scene
%                                  (cube + lattice + sphere) shrinks uniformly.
%   Internal  (co-moving)        : the observer's ruler co-scales -> nothing
%                                  changes; rho is not measurable from inside.
%
% Run headless:  matlab -batch two_observer_sphere

outdir = fileparts(mfilename('fullpath')); if isempty(outdir), outdir = pwd; end

% ---- parameters ----
rho  = [1 2 4 8];          % increasing coordinate-density ratio (rho_now = 1)
a    = rho.^(-1/3);        % scale factor: physical size of any coord-fixed feature
Rs0  = 0.72;               % sphere coord radius  (fixed FRACTION of the cube)
L0   = 1.15;               % coordinate-cube half-side at rho = 1
Vabs = 1.60;               % ABSOLUTE (God's) frame half-side -- FIXED, never scales
Vp   = Vabs*1.08;          % viewport
ng   = 5;                  % lattice points per edge = fixed coordinate count
Rs   = Rs0*a;  Lc = L0*a;  % sphere & cube shrink together (same factor a)

[xs,ys,zs] = sphere(48);
matter = [0.20 0.55 0.95];
gridc  = [0.45 0.45 0.45];
absc   = [0.85 0.15 0.15];   % absolute (God's) frame -- red, fixed

% ================= FIGURE 1: two-observer montage =================
fig = figure('Visible','off','Position',[70 70 1300 680],'Color','w');
tl  = tiledlayout(fig,2,numel(rho),'TileSpacing','compact','Padding','compact');
title(tl,'Sphere keeps constant volume WITHIN coordinate space: it & the cube shrink together vs a fixed absolute frame', ...
      'FontWeight','bold','FontSize',12);

for k = 1:numel(rho)
    % God's-eye: fixed absolute frame; coordinate scene (cube+lattice+sphere) shrinks together
    ax = nexttile(tl,k);
    hold(ax,'on');
    wcube(ax,Vabs,absc,2.2);                                % ABSOLUTE frame (fixed)
    scene(ax, Rs(k), Lc(k), ng, xs,ys,zs, matter, gridc);   % coordinate scene (shrinks)
    finish(ax,Vp);
    title(ax,sprintf('God''s-eye:  \\rho=%g   (a=%.3f)',rho(k),a(k)),'FontSize',10);
    if k==1, put_ylabel(ax,'physical / absolute'); end

    % Internal: co-moving -> identical every frame (rho unmeasurable from inside)
    ax2 = nexttile(tl,numel(rho)+k);
    scene(ax2, Rs0, L0, ng, xs,ys,zs, matter, gridc); hold(ax2,'on');
    finish(ax2,Vp);
    title(ax2,sprintf('Internal (co-moving):  \\rho=%g',rho(k)),'FontSize',10);
    if k==1, put_ylabel(ax2,'coordinate / co-moving'); end
end
f1 = fullfile(outdir,'two_observer_montage.png');
exportgraphics(fig,f1,'Resolution',150);

% ================= FIGURE 2: what scales vs what is invariant =================
fig2 = figure('Visible','off','Position',[70 70 740 520],'Color','w');
ax = axes(fig2); hold(ax,'on'); grid(ax,'on'); box(ax,'on');
rr = logspace(0,1.2,200);
plot(ax,rr,rr.^(-1/3),'-','LineWidth',2.6,'DisplayName','sphere AND cube physical size = \rho^{-1/3} (shrink together)');
plot(ax,rr,ones(size(rr)),'--','LineWidth',2.6,'DisplayName','sphere volume WITHIN cube = CONST (invariant)');
set(ax,'XScale','log','YScale','log');
xlabel(ax,'coordinate density ratio   \rho/\rho_{now}');
ylabel(ax,'relative to now');
title(ax,'Everything coordinate-fixed shrinks together; the proportion is the invariant');
legend(ax,'Location','southwest');
f2 = fullfile(outdir,'scaling_laws.png');
exportgraphics(fig2,f2,'Resolution',150);

% ---- numeric confirmation ----
fprintf('\n rho\tsphere R\t cube L\t sphere/cube (within-cube volume^{1/3})\n');
for k=1:numel(rho), fprintf('%4g\t%.4f\t%.4f\t%.4f\n', rho(k), Rs(k), Lc(k), Rs(k)/Lc(k)); end
fprintf('\nSaved:\n  %s\n  %s\n', f1, f2);

% ================= local functions =================
function scene(ax, Rs, L, ng, xs,ys,zs, mc, gc)
    surf(ax, Rs*xs,Rs*ys,Rs*zs,'EdgeColor','none','FaceColor',mc,'FaceAlpha',0.30); hold(ax,'on');
    wcube(ax,L,gc,1.3);
    g = linspace(-L,L,ng); [X,Y,Z] = ndgrid(g,g,g);
    plot3(ax,X(:),Y(:),Z(:),'.','Color',gc,'MarkerSize',6);
end

function finish(ax,Vp)
    axis(ax,'equal'); axis(ax,Vp*[-1 1 -1 1 -1 1]); view(ax,35,20);
    set(ax,'XTick',[],'YTick',[],'ZTick',[],'Color','w','Clipping','on');
end

function wcube(ax,L,c,lw)
    v = L*[-1 -1 -1;1 -1 -1;1 1 -1;-1 1 -1;-1 -1 1;1 -1 1;1 1 1;-1 1 1];
    e = [1 2;2 3;3 4;4 1;5 6;6 7;7 8;8 5;1 5;2 6;3 7;4 8];
    for i=1:size(e,1), plot3(ax,v(e(i,:),1),v(e(i,:),2),v(e(i,:),3),'-','Color',c,'LineWidth',lw); end
end

function put_ylabel(ax,txt)
    ylabel(ax,txt,'FontSize',10,'FontWeight','bold','Visible','on'); set(ax,'YTickLabel',[]);
end
